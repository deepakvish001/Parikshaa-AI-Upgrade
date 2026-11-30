# Args: seed n mode [k] [p]. Prints one test: "n d" and then n prices.
# d is p percent of (largest price - smallest price) // (n - 1), the average gap in sorted order,
# so p near 100 or a bit above makes a tight test (few rows pass), small p makes many rows pass.
# Modes:
#   random - prices from 1..k (default 10^9), all different with high chance
#   dup    - prices from only k different values (default 3): many copies, so counting every
#            order of the boxes counts the same row many times
#   grid   - prices are 1 + s * r with r from 0..k (default 4): many gaps equal to d exactly,
#            which breaks a check with > instead of >=
#   big    - prices within k of 10^9 (default 1000)
#   shuffle- like random, but the prices are printed in decreasing order, so a walk that does not
#            sort first sees only 1 arrangement
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
k = int(args[3]) if len(args) > 3 else None
p = int(args[4]) if len(args) > 4 else None
rng = random.Random(seed)
TOP = 10**9

if mode == "dup":
    pool = rng.sample(range(1, 10**6), k or 3)
    vals = [rng.choice(pool) for _ in range(n)]
elif mode == "grid":
    s = rng.randint(1, 10**8)
    vals = [1 + s * rng.randint(0, k or 4) for _ in range(n)]
elif mode == "big":
    vals = [TOP - rng.randint(0, k or 1000) for _ in range(n)]
else:
    vals = [rng.randint(1, k or TOP) for _ in range(n)]

if p is None:
    p = rng.randint(0, 150)
if mode == "grid":
    d = s * max(0, round(p / 100 * (k or 4) / 2))
elif n > 1:
    d = (max(vals) - min(vals)) // (n - 1) * p // 100
else:
    d = rng.randint(0, TOP)
d = min(d, TOP)
if mode == "shuffle":
    vals.sort(reverse=True)
print(n, d)
print(" ".join(map(str, vals)))
