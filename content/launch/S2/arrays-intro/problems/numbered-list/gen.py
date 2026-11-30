# Args: seed n lo hi [mode]. Prints one test.
# Modes: random (default), same (every price equal to hi), counting (price of item k is k, so a shifted number shows).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
if mode == "same":
    a = [hi] * n
elif mode == "counting":
    a = [min(hi, max(lo, k)) for k in range(1, n + 1)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
