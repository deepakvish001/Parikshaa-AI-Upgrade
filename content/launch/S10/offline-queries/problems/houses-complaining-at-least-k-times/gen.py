import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = n
if kind == "one":
    log, k = [rng.randint(1, 10**9)] * n, rng.randint(1, n)
elif kind == "distinct":
    log, k = rng.sample(range(1, 10**9), n), rng.choice([1, 1, 2])
elif kind == "few":
    ids = rng.sample(range(1, 10**9), min(3, n))
    log, k = [rng.choice(ids) for _ in range(n)], rng.randint(1, max(1, n // 3))
elif kind == "kbig":
    log, k = [rng.randint(1, 3) for _ in range(n)], n
else:
    log, k = [rng.randint(1, max(1, n // 4)) for _ in range(n)], rng.randint(1, 3)
k = min(k, n)
print(n, q, k)
print(*log)
for _ in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind in ("distinct", "wide") or (n > 100 and rng.random() < 0.8):
        l, r = rng.randint(1, 20 if n > 100 else 1), n - rng.randint(0, 20 if n > 100 else 0)
    print(l, r)
