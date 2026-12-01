# Args: seed n lo hi [mode]. Prints one test: n, then n token numbers in lo..hi.
# Modes: random (default), far (a value never equals the one just before it, so repeats are never side by side).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
a = []
for _ in range(n):
    x = rng.randint(lo, hi)
    while mode == "far" and a and x == a[-1] and lo < hi:
        x = rng.randint(lo, hi)
    a.append(x)
print(n)
print(" ".join(map(str, a)))
