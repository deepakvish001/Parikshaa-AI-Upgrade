# Args: seed n lo hi [mode]. Prints one test: n prices in lo..hi.
# Modes:
#   random  (default) uniform prices.
#   desc    sorted from high to low (the input order is the worst for a solution that does not sort).
#   asc     sorted from low to high.
#   two     only the two prices lo and hi.
#   same    every price is lo.
#   dups    prices drawn from about sqrt(n) values, so many ties.
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
assert 1 <= n <= 100000 and 1 <= lo <= hi <= 10**6

if mode == "two":
    a = [rng.choice((lo, hi)) for _ in range(n)]
elif mode == "same":
    a = [lo] * n
elif mode == "dups":
    pool = [rng.randint(lo, hi) for _ in range(max(2, int(n ** 0.5)))]
    a = [rng.choice(pool) for _ in range(n)]
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
if mode == "desc":
    a.sort(reverse=True)
elif mode == "asc":
    a.sort()
print(n)
print(" ".join(map(str, a)))
