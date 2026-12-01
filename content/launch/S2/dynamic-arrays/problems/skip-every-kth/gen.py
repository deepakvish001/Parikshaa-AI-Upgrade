# Args: seed n k lo hi [mode]. Prints one test: "n k", then n book codes in lo..hi.
# k <= 0 means: pick k at random in 1..n + 2 (so k > n can happen).
# Modes: random (default), same (every code equal), count (codes 1, 2, 3, ... so positions are easy to see).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if k <= 0:
    k = rng.randint(1, n + 2)
if mode == "same":
    x = rng.randint(lo, hi)
    a = [x] * n
elif mode == "count":
    a = [lo + i for i in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(n, k)
print(" ".join(map(str, a)))
