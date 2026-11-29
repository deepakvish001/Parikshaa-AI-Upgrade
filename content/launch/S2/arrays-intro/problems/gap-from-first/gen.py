# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every day has the same delay), sorted (delays grow day by day),
#        farfirst (day 1 has the biggest delay hi, so every other gap is negative).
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
elif mode == "farfirst":
    a = [rng.randint(lo, hi - 1) for _ in range(n)]
    a[0] = hi
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
