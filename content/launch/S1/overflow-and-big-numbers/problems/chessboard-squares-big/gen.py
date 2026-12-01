# Args: seed lo hi [mode]. Prints one board side n in lo..hi.
# Modes: range (default), edges (n is lo or hi), notsix (n is not a multiple of 6).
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
    if mode == "notsix" and n % 6 == 0:
        n = n - 1 if n - 1 >= lo else n + 1
print(n)
