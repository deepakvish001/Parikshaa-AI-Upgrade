# Args: seed lo hi [mode]. Prints one number n in lo..hi.
# Modes: range (default), mult3 (n is a multiple of 3, so every bench is full),
# mult60 (n is a multiple of 60, so every room is full), edges (n is lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
if mode == "edges":
    n = rng.choice([lo, hi])
elif mode in ("mult3", "mult60"):
    k = 3 if mode == "mult3" else 60
    n = k * rng.randint(max(1, (lo + k - 1) // k), hi // k)
else:
    n = rng.randint(lo, hi)
print(n)
