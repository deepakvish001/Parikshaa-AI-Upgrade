# Args: seed lo hi [mode]. Prints one number of rows n in lo..hi.
# Modes: range (default, any value in lo..hi), edges (n is lo or hi), odd (an odd n in lo..hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    n = rng.choice([lo, hi])
elif mode == "odd":
    n = rng.randint(lo, hi) | 1
    if n > hi:
        n -= 2
else:
    n = rng.randint(lo, hi)
print(n)
