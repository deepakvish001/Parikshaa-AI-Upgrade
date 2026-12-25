import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = min(n, 20000)
if kind == "one":
    log = [7] * n
elif kind == "distinct":
    log = rng.sample(range(1, 100001), n)
elif kind == "twice":
    half = rng.sample(range(1, 100001), max(1, n // 2))
    log = (half + half)[:n]
    log += [1] * (n - len(log))
elif kind == "few":
    log = [rng.randint(1, 3) for _ in range(n)]
else:
    log = [rng.randint(1, max(1, n // 3)) for _ in range(n)]
print(n, q)
print(*log)
for i in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if n > 100 and (kind in ("twice", "wide") or rng.random() < 0.7):
        l, r = rng.randint(1, 30), n - rng.randint(0, 30)
    if i == 0:
        l, r = 1, n
    print(l, r)
