# Args: seed n m lo hi [mode]. Prints one test: list a with n values, list b with m values, in lo..hi.
# Modes: random (default), same (every value of both lists equal), rising (b grows: 1st < 2nd < ...).
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if mode == "same":
    x = rng.randint(lo, hi)
    a, b = [x] * n, [x] * m
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
    if mode == "rising":
        b = sorted(rng.sample(range(lo, hi + 1), m))
    else:
        b = [rng.randint(lo, hi) for _ in range(m)]
print(n)
print(" ".join(map(str, a)))
print(m)
print(" ".join(map(str, b)))
