# Args: seed n [mode] [maxh]. Prints one test: n jumps in 1..maxh (default 900).
# Modes: random (default), up (never decreasing), down (strictly decreasing as long as possible),
#        ties (only a few different values), saw (900, then 5 and 6 again and again: a slow walk
#        over wiped entries passes almost the whole history at every 6), steps (long falling runs,
#        each ended by one long jump that clears the board).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
maxh = int(args[3]) if len(args) > 3 else 900
rng = random.Random(seed)
h = []
if mode == "up":
    h = sorted(rng.randint(1, maxh) for _ in range(n))
elif mode == "down":
    v = maxh
    for _ in range(n):
        h.append(v)
        v = v - 1 if v > 1 else maxh
elif mode == "ties":
    vals = rng.sample(range(1, maxh + 1), min(3, maxh))
    h = [rng.choice(vals) for _ in range(n)]
elif mode == "saw":
    h = [maxh] + [5 if i % 2 == 0 else 6 for i in range(n - 1)]
elif mode == "steps":
    while len(h) < n:
        run = rng.randint(1, max(1, min(400, n // 10)))
        start = rng.randint(run + 1, maxh) if run + 1 <= maxh else maxh
        for j in range(run):
            h.append(max(1, start - j))
        h.append(rng.randint(start, maxh))
    h = h[:n]
else:
    h = [rng.randint(1, maxh) for _ in range(n)]
print(n)
print(" ".join(map(str, h)))
