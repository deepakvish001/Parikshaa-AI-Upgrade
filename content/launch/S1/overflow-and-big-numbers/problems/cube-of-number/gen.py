# Args: seed lo hi [mode]. Prints one side n in lo..hi.
# Modes: range (default, any value in lo..hi), edges (n is lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    n = rng.choice([lo, hi])
else:
    n = rng.randint(lo, hi)
print(n)
