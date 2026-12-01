# Args: seed n k [mode]. Prints one test. k = 0 means a random k in 1..n.
# Modes: random (usage 0..1000), ties (a few usage values, so equal peaks are common),
#        twins (pairs of equal high hours with low hours between: the earliest-on-ties rule decides),
#        rise, fall, flat (every hour equal), steps (equal usage in blocks).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)
if mode == "ties":
    vals = rng.sample(range(0, 1001), 3)
    u = [rng.choice(vals) for _ in range(n)]
elif mode == "twins":
    u = [rng.randint(0, 100) for _ in range(n)]
    i = 0
    while i < n:
        v = rng.randint(500, 1000)
        u[i] = v
        j = i + rng.randint(1, max(1, k - 1))
        if j < n:
            u[j] = v
        i = j + rng.randint(1, max(1, k))
elif mode == "rise":
    u = sorted(rng.randint(0, 1000) for _ in range(n))
elif mode == "fall":
    u = sorted((rng.randint(0, 1000) for _ in range(n)), reverse=True)
elif mode == "flat":
    v = rng.randint(0, 1000)
    u = [v] * n
elif mode == "steps":
    u = []
    while len(u) < n:
        u += [rng.randint(0, 1000)] * rng.randint(1, max(1, k))
    u = u[:n]
else:
    u = [rng.randint(0, 1000) for _ in range(n)]
print(n, k)
print(" ".join(map(str, u)))
