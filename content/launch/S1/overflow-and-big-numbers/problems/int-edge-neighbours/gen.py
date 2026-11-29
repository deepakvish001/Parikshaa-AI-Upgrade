# Args: seed lo hi [mode]. Prints one whole number x in lo..hi (lo and hi may be negative).
# Modes: range (default, any value in lo..hi), edges (x is lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    x = rng.choice([lo, hi])
else:
    x = rng.randint(lo, hi)
print(x)
