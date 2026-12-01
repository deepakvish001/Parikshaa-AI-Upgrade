# Args: seed n q mode [maxv]. Prints one test.
# Modes: random (prices 1..maxv with repeats, purses 1..maxv), ties (prices from a few values, many repeats), exact
# (every purse equals some price), between (purses fall strictly between two prices, or below/above all), low (every
# purse is below the cheapest price: all -1), high (every purse is at least the costliest price), same (all prices
# equal), steps (prices 1, 1, 2, 2, ... and purses near them).
# The stated limits are n, q <= 50000 and values <= 10^9. 100000 numbers of 10 digits would be 1.1 MB, over the
# 900 KB test cap, so the tests with n = q = 50000 use maxv = 10^6 (about 690 KB), and the full range 10^9 is
# tested with n = q = 35000 (about 690 KB).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
M = int(args[4]) if len(args) > 4 else 10**9
rng = random.Random(seed)

if mode == "ties":
    pool = sorted(rng.sample(range(1, M + 1), min(5, M)))
    a = sorted(rng.choice(pool) for _ in range(n))
elif mode == "same":
    a = [rng.randint(1, M)] * n
elif mode == "steps":
    a = [i // 2 + 1 for i in range(n)]
elif mode == "low":
    a = sorted(rng.randint(M // 2, M) for _ in range(n))
else:
    a = sorted(rng.randint(1, M) for _ in range(n))

xs = []
for _ in range(q):
    if mode == "exact":
        x = rng.choice(a)
    elif mode == "between":
        i = rng.randrange(n + 1)
        lo = a[i - 1] + 1 if i > 0 else 1
        hi = a[i] - 1 if i < n else M
        x = rng.randint(lo, hi) if lo <= hi else rng.choice(a)
    elif mode == "low":
        x = rng.randint(1, a[0] - 1) if a[0] > 1 else 1
    elif mode == "high":
        x = rng.randint(a[-1], M)
    elif mode == "steps":
        x = max(1, min(M, rng.choice(a) + rng.randint(-1, 1)))
    elif mode in ("ties", "same"):
        x = rng.choice(a) + rng.randint(-1, 1) if rng.random() < 0.7 else rng.randint(1, M)
        x = max(1, min(M, x))
    else:
        x = rng.choice(a) if rng.random() < 0.3 else rng.randint(1, M)
    xs.append(x)
print(n, q)
print(" ".join(map(str, a)))
print(" ".join(map(str, xs)))
