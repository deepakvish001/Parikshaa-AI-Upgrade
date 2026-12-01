# Args: seed lo hi [mode]. Prints one income x.
# Modes: range (default): lo <= x <= hi; edge: x is within 40 rupees of a slab edge (300000, 700000 or 1000000).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = (int(x) for x in args[:3])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edge":
    x = rng.choice([300000, 700000, 1000000]) + rng.randint(-40, 40)
else:
    x = rng.randint(lo, hi)
print(x)
