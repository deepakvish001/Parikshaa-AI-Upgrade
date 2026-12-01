# Args: seed lo hi [mode]. Prints the length l and the width w of the patch, each in lo..hi.
# Modes: range (default, any value in lo..hi), edges (each value is lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    vals = [rng.choice([lo, hi]) for _ in range(2)]
else:
    vals = [rng.randint(lo, hi) for _ in range(2)]
print(" ".join(str(v) for v in vals))
