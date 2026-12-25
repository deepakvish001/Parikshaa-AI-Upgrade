import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
order = list(range(1, n + 1))
if kind != "sorted":
    rng.shuffle(order)
if kind == "heavy":
    w = [10**6] * n
    limit = rng.choice([(n // 2) * 10**6, 3 * 10**9, n * 10**6])
    limit = max(1, limit)
elif kind == "never":
    w = [rng.randint(1, 5) for _ in range(n)]
    limit = 10**11
elif kind == "each":
    w = [rng.randint(3, 9) for _ in range(n)]
    limit = 3
elif kind == "one":
    w = [1] * n
    limit = n
elif kind == "exact":
    w = [2] * n
    limit = 2 * rng.randint(1, max(1, n // 2))
elif kind == "big":
    w = [rng.randint(1, 10**6) for _ in range(n)]
    limit = rng.randint(1, 10**7)
else:
    w = [rng.randint(1, 6) for _ in range(n)]
    limit = rng.randint(1, 15)
nxt = [0] * n
for a, b in zip(order, order[1:]):
    nxt[a - 1] = b
print(n, limit, order[0])
print(*w)
print(*nxt)
