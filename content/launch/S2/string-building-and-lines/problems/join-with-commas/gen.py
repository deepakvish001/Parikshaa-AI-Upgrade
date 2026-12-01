# Args: seed n lo hi [mode]. Prints one test: n, then n integers in lo..hi on one line.
# Modes: random (default), zeros (every value is 0), wide (only the longest numbers: lo or hi).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "zeros":
    values = [0] * n
elif mode == "wide":
    values = [rng.choice((lo, hi)) for _ in range(n)]
else:
    values = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, values)))
