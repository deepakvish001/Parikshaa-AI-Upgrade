# Args: seed n lo hi [mode]. Prints one test: n, then n values on one line.
# Modes: random (default), same (every value is hi), lastbig (random values, the last one is hi).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    a = [hi] * n
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
    if mode == "lastbig":
        a[-1] = hi
print(n)
print(" ".join(map(str, a)))
