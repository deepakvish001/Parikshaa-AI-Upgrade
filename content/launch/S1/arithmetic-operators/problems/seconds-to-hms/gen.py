# Args: seed lo hi [mode]. Prints one practice time s in seconds, in lo..hi.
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
