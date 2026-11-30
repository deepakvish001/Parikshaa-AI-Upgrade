# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every value equal), sorted (growing),
#        uniquefirst (the first value appears nowhere else, so losing it shows).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    x = rng.randint(lo, hi)
    vals = [x] * n
elif mode == "sorted":
    vals = sorted(rng.randint(lo, hi) for _ in range(n))
elif mode == "uniquefirst":
    vals = [hi] + [rng.randint(lo, hi - 1) for _ in range(n - 1)]
else:
    vals = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, vals)))
