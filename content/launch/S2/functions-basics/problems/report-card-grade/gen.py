# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), edges (only band edges and their neighbours),
#        exact (only the lowest mark of each band, plus 100).
import random
import sys

EDGES = [0, 1, 38, 39, 40, 41, 58, 59, 60, 61, 73, 74, 75, 76, 88, 89, 90, 91, 99, 100]
EXACT = [40, 60, 75, 90, 100]

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
pool = None
if mode == "edges":
    pool = [m for m in EDGES if lo <= m <= hi]
elif mode == "exact":
    pool = [m for m in EXACT if lo <= m <= hi]
lines = [str(t)]
for _ in range(t):
    if pool:
        lines.append(str(rng.choice(pool)))
    else:
        lines.append(str(rng.randint(lo, hi)))
print("\n".join(lines))
