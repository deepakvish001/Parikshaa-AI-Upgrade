import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, m, k = A[2], A[3], A[4]
MOD = 998244353
if k == -1:
    k = rng.choice([MOD - 1, MOD, MOD + 1, 2 * MOD, 10**18, 10**18 - 1, (MOD - 1) * 1000000])
spot = rng.randint(1, n)
rows = []
for j in range(m):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind == "same":
        l, r = max(1, n // 3), max(1, n - n // 3)
    elif kind == "single":
        r = l
    elif kind == "full":
        l, r = 1, n
    elif kind == "spot":
        l = spot
        r = rng.randint(spot, n)
    elif kind == "half":
        l, r = (1, max(1, n // 2)) if j % 2 == 0 else (n, n)
    elif kind == "touch":
        cut = n // 2
        l, r = (1, max(1, cut)) if j % 2 == 0 else (min(n, cut + 1), n)
    rows.append((l, r))
print(n, m, k)
for l, r in rows:
    print(l, r)
