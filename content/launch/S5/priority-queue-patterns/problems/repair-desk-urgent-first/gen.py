# Args: seed t n maxa maxd maxu [mode]. Prints one test file with t days.
# n = 0 picks a random n in 1..7 per day. Arrivals in 0..maxa, work in 1..maxd, urgency in 1..maxu.
# Phones are written in a shuffled order (phone numbers follow the input order).
# Modes: random (default),
#        burst (every phone arrives in the first maxa // 50 + 1 minutes: a long waiting line),
#        climb (each new phone is more urgent than the last and arrives before it is done: a pause each time),
#        ties (only 2 urgency values and few arrival minutes: the order of arrival and number decides),
#        edge (every phone arrives exactly when the previous one would end, more urgent half of the time),
#        idle (arrivals far apart: the desk is often empty),
#        long (every phone arrives at minute 0 or 1 with long work: the total wait passes 2^31),
#        group (groups arrive in the same minute, later numbers more urgent: at most one pause per group).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, maxa, maxd, maxu = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 7)
    ph = []
    if mode == "burst":
        top = maxa // 50 + 1
        ph = [(rng.randint(0, top), rng.randint(1, maxd), rng.randint(1, maxu)) for _ in range(n)]
    elif mode == "climb":
        a = 0
        for i in range(n):
            d = rng.randint(2, maxd)
            u = min(maxu, 1 + i * max(1, maxu // max(1, n)))
            ph.append((min(a, maxa), d, u))
            a += rng.randint(1, d - 1) if d > 1 else 1
    elif mode == "ties":
        times = [rng.randint(0, maxa) for _ in range(3)]
        us = [rng.randint(1, maxu) for _ in range(2)]
        ph = [(rng.choice(times), rng.randint(1, maxd), rng.choice(us)) for _ in range(n)]
    elif mode == "edge":
        a = rng.randint(0, 5)
        u = rng.randint(1, max(1, maxu // 2))
        for i in range(n):
            d = rng.randint(1, maxd)
            ph.append((min(a, maxa), d, u))
            a += d
            u = min(maxu, u + 1) if rng.random() < 0.5 else max(1, u - 1)
    elif mode == "idle":
        a = 0
        for i in range(n):
            d = rng.randint(1, maxd)
            ph.append((min(a, maxa), d, rng.randint(1, maxu)))
            a += d + rng.randint(0, maxd)
    elif mode == "group":
        a = 0
        while len(ph) < n:
            base = rng.randint(1, max(1, maxu - 10))
            for i in range(min(8, n - len(ph))):
                ph.append((min(a, maxa), rng.randint(1, maxd), min(maxu, base + i)))
            a += rng.randint(1, 4 * maxd)
    elif mode == "long":
        ph = [(rng.randint(0, 1), rng.randint(maxd // 2, maxd), rng.randint(1, maxu)) for _ in range(n)]
    else:
        ph = [(rng.randint(0, maxa), rng.randint(1, maxd), rng.randint(1, maxu)) for _ in range(n)]
    if mode != "group":
        rng.shuffle(ph)
    lines.append(str(n))
    for a, d, u in ph:
        lines.append(f"{a} {d} {u}")
print("\n".join(lines))
