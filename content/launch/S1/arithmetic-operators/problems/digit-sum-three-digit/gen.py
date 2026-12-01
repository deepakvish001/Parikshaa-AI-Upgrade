# Args: seed lo hi [mode]. Prints one 3-digit milestone number n, in lo..hi (keep lo >= 100 and hi <= 999).
# Modes: range (default, any value in lo..hi), edges (lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    print(rng.choice([lo, hi]))
else:
    print(rng.randint(lo, hi))
