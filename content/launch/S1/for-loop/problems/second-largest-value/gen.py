# Args: seed n lo hi k. Prints n, then n readings in lo..hi.
# k = 0: every reading is random. k > 0: the readings are picked from only k random values,
# so the same value comes many times (k = 1 makes all readings equal).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi, k = (int(x) for x in args[:5])
rng = random.Random(seed)
if k > 0:
    pool = [rng.randint(lo, hi) for _ in range(k)]
    vals = [rng.choice(pool) for _ in range(n)]
else:
    vals = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, vals)))
