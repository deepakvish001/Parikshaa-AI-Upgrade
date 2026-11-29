# Args: seed n k lo hi [mode]. Prints one test: "n k" and then n values.
# k = 0 picks a random k in 1..n; k = -1 means k = n.
# Modes: random (default), same (every value equal), sorted (values grow from left to right).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)
elif k == -1:
    k = n
if mode == "same":
    v = rng.randint(lo, hi)
    a = [v] * n
elif mode == "sorted":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n, k)
print(" ".join(map(str, a)))
