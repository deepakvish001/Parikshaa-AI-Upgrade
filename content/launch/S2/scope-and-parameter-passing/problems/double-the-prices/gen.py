# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every price equal), big (every price at least 1073741824,
#        so its double does not fit in a 32-bit int), sorted (prices grow along the list).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
elif mode == "big":
    a = [rng.randint(max(lo, 1073741824), hi) for _ in range(n)]
elif mode == "sorted":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
