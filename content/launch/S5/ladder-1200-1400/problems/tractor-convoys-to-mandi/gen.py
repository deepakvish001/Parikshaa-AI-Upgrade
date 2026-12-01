# Args: seed n D vmax [mode]. Prints one test: n tractors on a road to the mandi at D.
# Modes: random (default), ties (speeds from a small set and distances that are multiples of
#        them, so many tractors reach the mandi at exactly the same moment), front-slow (the front
#        tractor is the slowest in time: everything ends in one convoy), spread (the farther back,
#        the later the arrival: nobody catches anyone, the stack grows to n), waves (most tractors
#        are fast, a few slow ones collect convoys behind them).
import random
import sys

args = sys.stdin.readline().split()
seed, n, D, vmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
n = min(n, D)

if mode == "ties":
    speeds = [1, 2, 3, 4, 6, 12]
    kmax = max(1, D // 12)
    used, tr = set(), []
    tries = 0
    while len(tr) < n and tries < 50 * n + 1000:
        tries += 1
        v = rng.choice(speeds)
        k = rng.randint(1, min(kmax, 6 if rng.random() < 0.7 else kmax))
        p = D - k * v
        if 0 <= p < D and p not in used:
            used.add(p)
            tr.append((p, v))
    n = len(tr)
else:
    pos = sorted(rng.sample(range(D), n))
    if mode == "front-slow":
        front = pos[-1]
        tf = D - front  # front tractor at speed 1 takes tf
        tr = [(p, max(1, -(-(D - p) // tf))) for p in pos[:-1]] + [(front, 1)]
    elif mode == "spread":
        v = rng.randint(1, vmax)
        tr = [(p, v) for p in pos]
    elif mode == "waves":
        tr = [(p, rng.randint(1, max(1, vmax // 1000)) if rng.random() < 0.02 else rng.randint(vmax // 2 + 1, vmax)) for p in pos]
    else:
        tr = [(p, rng.randint(1, vmax)) for p in pos]
rng.shuffle(tr)
print(n, D)
print("\n".join(f"{p} {v}" for p, v in tr))
