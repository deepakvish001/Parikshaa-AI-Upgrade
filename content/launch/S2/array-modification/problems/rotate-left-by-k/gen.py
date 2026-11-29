# Args: seed n kmax lo hi [mode]. Prints one test: n different roll numbers in lo..hi and a day count k.
# Modes: random (default: k in 0..kmax), exact (k = kmax), multiple (k is a multiple of n, at most kmax),
#        last (k % n == n - 1, at most kmax).
import random
import sys

args = sys.stdin.readline().split()
seed, n, kmax, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
a = rng.sample(range(lo, hi + 1), n)
if mode == "exact":
    k = kmax
elif mode == "multiple":
    k = n * rng.randint(0, kmax // n)
elif mode == "last":
    k = n * rng.randint(0, (kmax - (n - 1)) // n) + (n - 1)
else:
    k = rng.randint(0, kmax)
print(n, k)
print(" ".join(map(str, a)))
