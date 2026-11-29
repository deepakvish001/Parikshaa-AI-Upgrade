# Args: seed lo hi [mode]. Prints "a b", 2 heights in lo..hi.
# Modes: range (default), same (a = b), edges (each is lo or hi), up (a < b, so a - b is negative).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    a, b = rng.choice([lo, hi]), rng.choice([lo, hi])
elif mode == "same":
    a = rng.randint(lo, hi)
    b = a
else:
    a, b = rng.randint(lo, hi), rng.randint(lo, hi)
    if mode == "up":
        while a == b:
            b = rng.randint(lo, hi)
        a, b = min(a, b), max(a, b)
print(a, b)
