# Args: seed n lo hi [mode]. Prints one test: n and then n values.
# Modes: random (default), same (every value equal), sorted (values grow from left to right).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
elif mode == "sorted":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
