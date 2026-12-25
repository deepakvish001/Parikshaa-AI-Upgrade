import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "one":
    log = [rng.randint(1, 100000)] * n
elif kind == "distinct":
    log = rng.sample(range(1, 100001), n)
elif kind == "two":
    log = [rng.choice((1, 2)) for _ in range(n)]
elif kind == "halves":
    half = n // 2
    log = list(range(1, half + 1)) * 2 + [100000] * (n - 2 * half)
elif kind == "few":
    log = [rng.randint(1, 3) for _ in range(n)]
else:
    log = [rng.randint(1, max(1, n // 2)) for _ in range(n)]
print(n, q)
print(*log)
for _ in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind in ("halves", "one", "distinct") or rng.random() < 0.2:
        l = rng.randint(1, max(1, n // 50))
        r = n - rng.randint(0, max(0, n // 50 - 1))
    print(l, r)
