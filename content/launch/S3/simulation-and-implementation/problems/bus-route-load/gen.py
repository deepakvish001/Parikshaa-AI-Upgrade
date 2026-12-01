# Args: seed n mode. Prints one input: "n C", then n lines "d u" (d never exceeds the load).
# Modes:
#   small  - n from 1 to 8, C from 1 to 10, crowds up to 12 (the brute checks these)
#   big    - C near 2 * 10^9 and crowds near 2 * 10^9: load + u passes 2^31
#   exact  - the crowd often equals the free seats exactly, or 1 more (off-by-one checks)
#   full   - large crowds, few get off: the bus is full most of the time
#   crowd  - many get off and many wait at every stop
#   random - random sizes
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
LIM = 2 * 10**9

if mode == "small":
    n = rng.randint(1, 8)
    cap = rng.randint(1, 10)
elif mode == "big":
    cap = rng.randint(LIM - 1000, LIM)
else:
    cap = rng.randint(1, LIM) if rng.random() < 0.5 else rng.randint(1, 1000)
load = 0
rows = []
for i in range(n):
    if mode == "small":
        d = rng.randint(0, load)
        u = rng.randint(0, 12)
    elif mode == "big":
        d = rng.randint(0, load) if rng.random() < 0.3 else rng.randint(0, load // 1000)
        u = rng.randint(LIM // 2, LIM)
    elif mode == "exact":
        d = rng.randint(0, load)
        free = cap - (load - d)
        u = max(0, free + rng.choice([-1, 0, 0, 1]))
    elif mode == "full":
        d = rng.randint(0, load // 10)
        u = rng.randint(0, min(LIM, 3 * cap))
    elif mode == "crowd":
        d = rng.randint(load // 2, load)
        u = rng.randint(0, min(LIM, 2 * cap))
    else:
        d = rng.randint(0, load)
        u = rng.randint(0, min(LIM, cap * 2))
    load -= d
    load += min(u, cap - load)
    rows.append(f"{d} {u}")
print(n, cap)
print("\n".join(rows))
