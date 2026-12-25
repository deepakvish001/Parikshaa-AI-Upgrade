import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kinds, mode = A[1], A[2], A[3], A[4]
if mode == "skew":
    types = [min(int(rng.expovariate(1.0) * kinds / 4) + 1, n) for _ in range(n)]
elif mode == "blocks":
    types = []
    while len(types) < n:
        types += [rng.randint(1, kinds)] * rng.randint(1, max(1, 2 * n // kinds))
    types = types[:n]
elif mode == "one":
    types = [1 if rng.random() < 0.98 else rng.randint(1, kinds) for _ in range(n)]
else:
    types = [rng.randint(1, kinds) for _ in range(n)]
print(n, q)
print(*types)
for x in range(q):
    if mode == "jump":
        l = rng.randint(1, n)
        r = rng.randint(l, min(n, l + n // 50)) if x % 2 else n
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    width = r - l + 1
    pick = rng.randrange(6)
    if pick == 0:
        k = rng.randint(0, n)
    elif pick == 1:
        k = width
    elif pick == 2:
        k = width - 1
    else:
        k = rng.randint(0, width)
    print(l, r, k)
