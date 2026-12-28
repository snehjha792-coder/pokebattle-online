const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

// === MONO-TYPE EFFECTIVENESS CHART ===
const TYPE_CHART = {
  Fire:     { Grass: 2, Water: 0.5, Rock: 0.5, Fire: 0.5 },
  Water:    { Fire: 2, Rock: 2, Grass: 0.5, Water: 0.5 },
  Grass:    { Water: 2, Rock: 2, Fire: 0.5, Flying: 0.5, Grass: 0.5 },
  Electric: { Water: 2, Flying: 2, Grass: 0.5, Electric: 0.5, Rock: 1 },
  Flying:   { Grass: 2, Electric: 0.5, Rock: 0.5 },
  Rock:     { Fire: 2, Flying: 2, Electric: 1, Water: 1, Grass: 1 },
  Ghost:    { Ghost: 2, Normal: 0 }
};

function getTypeMultiplier(moveType, defType) {
  return (TYPE_CHART[moveType] && TYPE_CHART[moveType][defType] !== undefined)
    ? TYPE_CHART[moveType][defType]
    : 1;
}

// === YOUR 9 ORIGINAL POKÉMON ROSTER ===
const POKEDEX = {
  flamivix: {
    id: 'flamivix', name: 'Flamivix', type: 'Fire', img: 'images/flamivix.png',
    stats: { hp: 78, atk: 65, def: 60, spa: 95, spd: 70, spe: 105 },
    moves: [
      { name: 'Phoenix Flare', type: 'Fire', cat: 'spa', pow: 90, acc: 100 },
      { name: 'Ember Talon',   type: 'Fire', cat: 'atk', pow: 65, acc: 100 },
      { name: 'Sky Dive',      type: 'Flying', cat: 'atk', pow: 75, acc: 95 },
      { name: 'Heat Wave',     type: 'Fire', cat: 'spa', pow: 85, acc: 90 }
    ]
  },
  trevench: {
    id: 'trevench', name: 'Trevench', type: 'Grass', img: 'images/trevench.png',
    stats: { hp: 95, atk: 90, def: 100, spa: 60, spd: 85, spe: 50 },
    moves: [
      { name: 'Timber Slam',   type: 'Grass', cat: 'atk', pow: 85, acc: 100 },
      { name: 'Shadow Ambush', type: 'Ghost', cat: 'atk', pow: 70, acc: 100 },
      { name: 'Vine Crush',    type: 'Grass', cat: 'atk', pow: 95, acc: 90 },
      { name: 'Leaf Storm',    type: 'Grass', cat: 'spa', pow: 100, acc: 85 }
    ]
  },
  jetavian: {
    id: 'jetavian', name: 'Jetavian', type: 'Flying', img: 'images/jetavian.png',
    stats: { hp: 80, atk: 100, def: 70, spa: 75, spd: 70, spe: 130 },
    moves: [
      { name: 'Sonic Wing',    type: 'Flying', cat: 'atk', pow: 90, acc: 100 },
      { name: 'Jet Stream',    type: 'Flying', cat: 'spa', pow: 85, acc: 95 },
      { name: 'Steel Beak',    type: 'Rock',   cat: 'atk', pow: 70, acc: 100 },
      { name: 'Sky Slash',     type: 'Flying', cat: 'atk', pow: 75, acc: 100 }
    ]
  },
  voltareen: {
    id: 'voltareen', name: 'Voltareen', type: 'Electric', img: 'images/voltareen.png',
    stats: { hp: 75, atk: 80, def: 65, spa: 100, spd: 75, spe: 125 },
    moves: [
      { name: 'Bolt Charge',   type: 'Electric', cat: 'spa', pow: 90, acc: 100 },
      { name: 'Spark Antler',  type: 'Electric', cat: 'atk', pow: 80, acc: 100 },
      { name: 'Volt Dash',     type: 'Electric', cat: 'atk', pow: 70, acc: 100 },
      { name: 'Thunder Strike',type: 'Electric', cat: 'spa', pow: 110, acc: 75 }
    ]
  },
  terragrand: {
    id: 'terragrand', name: 'Terragrand', type: 'Rock', img: 'images/terragrand.png',
    stats: { hp: 115, atk: 120, def: 125, spa: 55, spd: 80, spe: 40 },
    moves: [
      { name: 'Quake Pillar',  type: 'Rock', cat: 'atk', pow: 100, acc: 90 },
      { name: 'Boulder Smash', type: 'Rock', cat: 'atk', pow: 85, acc: 100 },
      { name: 'Ancient Pulse', type: 'Rock', cat: 'spa', pow: 80, acc: 95 },
      { name: 'Crag Drop',     type: 'Rock', cat: 'atk', pow: 75, acc: 100 }
    ]
  },
  voltoroid: {
    id: 'voltoroid', name: 'Voltoroid', type: 'Electric', img: 'images/voltoroid.png',
    stats: { hp: 85, atk: 75, def: 95, spa: 105, spd: 95, spe: 80 },
    moves: [
      { name: 'Turbine Shock', type: 'Electric', cat: 'spa', pow: 95, acc: 95 },
      { name: 'Air Spin',      type: 'Flying',   cat: 'spa', pow: 75, acc: 100 },
      { name: 'Static Cannon', type: 'Electric', cat: 'spa', pow: 85, acc: 100 },
      { name: 'Core Surge',    type: 'Electric', cat: 'atk', pow: 75, acc: 100 }
    ]
  },
  revensteed: {
    id: 'revensteed', name: 'Revensteed', type: 'Ghost', img: 'images/revensteed.png',
    stats: { hp: 88, atk: 105, def: 75, spa: 95, spd: 85, spe: 110 },
    moves: [
      { name: 'Phantom Hoof',  type: 'Ghost', cat: 'atk', pow: 90, acc: 100 },
      { name: 'Spectral Flame',type: 'Fire',  cat: 'spa', pow: 80, acc: 95 },
      { name: 'Soul Charge',   type: 'Ghost', cat: 'spa', pow: 95, acc: 95 },
      { name: 'Shadow Gallop', type: 'Ghost', cat: 'atk', pow: 75, acc: 100 }
    ]
  },
  swardfin: {
    id: 'swardfin', name: 'Swardfin', type: 'Water', img: 'images/swardfin.png',
    stats: { hp: 82, atk: 110, def: 72, spa: 80, spd: 70, spe: 120 },
    moves: [
      { name: 'Blade Tide',    type: 'Water', cat: 'atk', pow: 90, acc: 100 },
      { name: 'Hydro Thrust',  type: 'Water', cat: 'spa', pow: 85, acc: 100 },
      { name: 'Riptide Slice', type: 'Water', cat: 'atk', pow: 75, acc: 100 },
      { name: 'Deep Piercer',  type: 'Water', cat: 'atk', pow: 100, acc: 85 }
    ]
  },
  infernalynx: {
    id: 'infernalynx', name: 'Infernalynx', type: 'Fire', img: 'images/infernalynx.png',
    stats: { hp: 90, atk: 115, def: 80, spa: 110, spd: 78, spe: 108 },
    moves: [
      { name: 'Cursed Inferno',type: 'Fire',  cat: 'spa', pow: 100, acc: 90 },
      { name: 'Hellfire Claw', type: 'Fire',  cat: 'atk', pow: 90, acc: 100 },
      { name: 'Wraith Bite',   type: 'Ghost', cat: 'atk', pow: 80, acc: 100 },
      { name: 'Blaze Roar',    type: 'Fire',  cat: 'spa', pow: 85, acc: 95 }
    ]
  }
};

const rooms = new Map();

function generateCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

function createTeamInstance(pokemonIds) {
  return pokemonIds.map(id => {
    const base = POKEDEX[id];
    const maxHp = base.stats.hp * 2 + 110; // Scaled Level 100 style HP
    return {
      ...base,
      maxHp,
      hp: maxHp,
      fainted: false
    };
  });
}

function pickRandomTeam(size) {
  const keys = Object.keys(POKEDEX);
  const shuffled = [...keys].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, size);
}

function calculateDamage(attacker, defender, move) {
  const atkStat = move.cat === 'atk' ? attacker.stats.atk : attacker.stats.spa;
  const defStat = move.cat === 'atk' ? defender.stats.def : defender.stats.spd;
  const stab = attacker.type === move.type ? 1.25 : 1;
  const eff = getTypeMultiplier(move.type, defender.type);
  const rand = 0.85 + Math.random() * 0.15;

  const baseDmg = (((2 * 50 / 5 + 2) * move.pow * (atkStat / defStat)) / 50 + 2);
  const total = Math.max(1, Math.floor(baseDmg * stab * eff * rand));
  return { damage: total, effectiveness: eff };
}

function getRoomSummary(room) {
  return {
    code: room.code,
    mode: room.mode,
    teamSize: room.teamSize,
    arena: room.arena,
    status: room.status,
    players: room.players.map(p => ({
      id: p.id,
      name: p.name,
      teamNum: p.teamNum,
      isCpu: p.isCpu,
      activeIdx: p.activeIdx,
      activeMon: p.roster[p.activeIdx],
      aliveCount: p.roster.filter(m => !m.fainted).length,
      totalCount: p.roster.length,
      roster: p.roster
    })),
    log: room.log.slice(-8)
  };
}

function resolveTurn(room) {
  // Queue CPU moves automatically
  room.players.forEach(p => {
    if (p.isCpu && !room.pendingActions[p.id]) {
      const active = p.roster[p.activeIdx];
      if (!active || active.fainted) return;
      const moveIdx = Math.floor(Math.random() * active.moves.length);
      const enemies = room.players.filter(o => o.teamNum !== p.teamNum && o.roster[o.activeIdx] && !o.roster[o.activeIdx].fainted);
      if (enemies.length === 0) return;
      const target = enemies[Math.floor(Math.random() * enemies.length)];
      room.pendingActions[p.id] = { type: 'move', moveIdx, targetId: target.id };
    }
  });

  // Sort actions by Pokémon Speed
  const actions = Object.entries(room.pendingActions).map(([pid, act]) => {
    const player = room.players.find(p => p.id === pid);
    const speed = player.roster[player.activeIdx]?.stats.spe || 0;
    return { pid, player, act, speed };
  }).sort((a, b) => b.speed - a.speed);

  for (const item of actions) {
    const { player, act } = item;
    if (!player) continue;
    const attacker = player.roster[player.activeIdx];
    if (!attacker || attacker.fainted) continue;

    if (act.type === 'switch') {
      if (player.roster[act.switchIdx] && !player.roster[act.switchIdx].fainted) {
        player.activeIdx = act.switchIdx;
        room.log.push(`${player.name} switched to ${player.roster[act.switchIdx].name}!`);
      }
      continue;
    }

    const targetPlayer = room.players.find(p => p.id === act.targetId);
    if (!targetPlayer) continue;
    const defender = targetPlayer.roster[targetPlayer.activeIdx];
    if (!defender || defender.fainted) continue;

    const move = attacker.moves[act.moveIdx];
    if (Math.random() * 100 > move.acc) {
      room.log.push(`${attacker.name}'s ${move.name} missed!`);
      continue;
    }

    const { damage, effectiveness } = calculateDamage(attacker, defender, move);
    defender.hp = Math.max(0, defender.hp - damage);

    let effText = '';
    if (effectiveness >= 2) effText = " It's SUPER EFFECTIVE!";
    else if (effectiveness === 0) effText = " It had no effect!";
    else if (effectiveness < 1) effText = " It's resisted...";

    room.log.push(`${attacker.name} used ${move.name} on ${defender.name} (-${damage} HP).${effText}`);

    if (defender.hp === 0) {
      defender.fainted = true;
      room.log.push(`${defender.name} fainted!`);
      // Auto-send next available Pokémon
      const nextIdx = targetPlayer.roster.findIndex(m => !m.fainted);
      if (nextIdx !== -1) {
        targetPlayer.activeIdx = nextIdx;
        room.log.push(`${targetPlayer.name} sent out ${targetPlayer.roster[nextIdx].name}!`);
      }
    }
  }

  room.pendingActions = {};

  // Check win condition
  const team1Alive = room.players.filter(p => p.teamNum === 1).some(p => p.roster.some(m => !m.fainted));
  const team2Alive = room.players.filter(p => p.teamNum === 2).some(p => p.roster.some(m => !m.fainted));

  if (!team1Alive || !team2Alive) {
    room.status = 'finished';
    const winner = team1Alive ? 'Team 1' : 'Team 2';
    room.log.push(`🏆 ${winner} wins the battle!`);
    io.to(room.code).emit('gameOver', { winner, state: getRoomSummary(room) });
  } else {
    io.to(room.code).emit('battleUpdate', getRoomSummary(room));
  }
}

io.on('connection', (socket) => {
  socket.emit('pokedex', POKEDEX);

  socket.on('createRoom', ({ name, mode, teamSize, arena, teamIds }) => {
    const code = generateCode();
    const chosenTeam = teamIds && teamIds.length === teamSize ? teamIds : pickRandomTeam(teamSize);

    const room = {
      code,
      mode,
      teamSize,
      arena: arena || 'meadow',
      status: 'waiting',
      players: [{
        id: socket.id,
        name: name || 'Player 1',
        teamNum: 1,
        isCpu: false,
        roster: createTeamInstance(chosenTeam),
        activeIdx: 0
      }],
      pendingActions: {},
      log: [`Room ${code} created (${mode}, ${teamSize}v${teamSize}).`]
    };

    // Add CPU players immediately for CPU modes
    if (mode === '1vCPU') {
      room.players.push({
        id: 'cpu-1', name: 'CPU Trainer', teamNum: 2, isCpu: true,
        roster: createTeamInstance(pickRandomTeam(teamSize)), activeIdx: 0
      });
      room.status = 'battle';
      room.log.push('Battle started vs CPU!');
    } else if (mode === '2vCPU') {
      room.players.push(
        { id: 'cpu-ally', name: 'CPU Ally', teamNum: 1, isCpu: true, roster: createTeamInstance(pickRandomTeam(teamSize)), activeIdx: 0 },
        { id: 'cpu-1', name: 'CPU Alpha', teamNum: 2, isCpu: true, roster: createTeamInstance(pickRandomTeam(teamSize)), activeIdx: 0 },
        { id: 'cpu-2', name: 'CPU Beta', teamNum: 2, isCpu: true, roster: createTeamInstance(pickRandomTeam(teamSize)), activeIdx: 0 }
      );
      room.status = 'battle';
      room.log.push('2v2 Battle started with CPU Ally vs CPUs!');
    }

    rooms.set(code, room);
    socket.join(code);
    socket.emit('roomJoined', { roomCode: code, playerId: socket.id, state: getRoomSummary(room) });
  });

  socket.on('joinRoom', ({ code, name, teamIds }) => {
    const upperCode = (code || '').toUpperCase().trim();
    const room = rooms.get(upperCode);
    if (!room) return socket.emit('errorMsg', 'Room not found!');

    const maxPlayers = room.mode === '2v2' ? 4 : 2;
    if (room.players.length >= maxPlayers) return socket.emit('errorMsg', 'Room is full!');

    const teamNum = room.mode === '2v2' ? (room.players.length < 2 ? 1 : 2) : 2;
    const chosenTeam = teamIds && teamIds.length === room.teamSize ? teamIds : pickRandomTeam(room.teamSize);

    room.players.push({
      id: socket.id,
      name: name || `Player ${room.players.length + 1}`,
      teamNum,
      isCpu: false,
      roster: createTeamInstance(chosenTeam),
      activeIdx: 0
    });

    socket.join(upperCode);
    room.log.push(`${name || 'A trainer'} joined Team ${teamNum}!`);

    if (room.players.length === maxPlayers) {
      room.status = 'battle';
      room.log.push('All players ready! Battle begins!');
    }

    io.to(upperCode).emit('battleUpdate', getRoomSummary(room));
    socket.emit('roomJoined', { roomCode: upperCode, playerId: socket.id, state: getRoomSummary(room) });
  });

  socket.on('submitAction', ({ code, action }) => {
    const room = rooms.get(code);
    if (!room || room.status !== 'battle') return;

    room.pendingActions[socket.id] = action;
    const humanPlayers = room.players.filter(p => !p.isCpu && p.roster.some(m => !m.fainted));
    const allSubmitted = humanPlayers.every(p => room.pendingActions[p.id]);

    if (allSubmitted) {
      resolveTurn(room);
    } else {
      socket.emit('waitingTurn');
    }
  });

  socket.on('disconnect', () => {
    rooms.forEach((room, code) => {
      if (room.players.some(p => p.id === socket.id)) {
        room.log.push('A player disconnected.');
        io.to(code).emit('battleUpdate', getRoomSummary(room));
      }
    });
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`🔥 PokéBattle Online running at http://localhost:${PORT}`));
