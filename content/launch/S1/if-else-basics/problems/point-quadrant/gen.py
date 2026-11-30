# Args: seed lo hi [mode]. Prints "x y" where the size of each number is in lo..hi (lo >= 1, so never 0).
# Modes: range (default, random signs), 1 / 2 / 3 / 4 (the point is in that quadrant), edges (each size is lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    x, y = rng.choice([lo, hi]), rng.choice([lo, hi])
else:
    x, y = rng.randint(lo, hi), rng.randint(lo, hi)
signs = {"1": (1, 1), "2": (-1, 1), "3": (-1, -1), "4": (1, -1)}
sx, sy = signs.get(mode, (rng.choice([1, -1]), rng.choice([1, -1])))
print(sx * x, sy * y)
