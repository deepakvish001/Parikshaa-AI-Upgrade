# Args: seed lo hi [mode]. Prints one amount n in lo..hi.
# Modes: range (default), tie (n ends in exactly 50), near (n ends in 49 or 51), edges (n is lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "range"
rng = random.Random(seed)
n = rng.randint(lo, hi)
if mode == "edges":
    n = rng.choice([lo, hi])
elif mode in ("tie", "near"):
    end = 50 if mode == "tie" else rng.choice([49, 51])
    a, b = (lo - end + 99) // 100, (hi - end) // 100
    if 0 <= a <= b:
        n = rng.randint(a, b) * 100 + end
print(n)
