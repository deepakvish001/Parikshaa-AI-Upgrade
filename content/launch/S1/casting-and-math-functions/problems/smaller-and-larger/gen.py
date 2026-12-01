# Args: seed lo hi [mode]. Prints "a b", 2 whole numbers in lo..hi.
# Modes: range (default), same (a = b), edges (each is lo or hi), desc (a > b, so the input order is wrong).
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
    if mode == "desc":
        while a == b:
            b = rng.randint(lo, hi)
        a, b = max(a, b), min(a, b)
print(a, b)
