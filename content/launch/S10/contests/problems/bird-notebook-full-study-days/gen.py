import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, m, L, C, kind = A[0], A[1], A[2], A[3], A[4], A[5]
if kind == "tie":
    need = [rng.randint(1, 3) for _ in range(m)]
    worth = [rng.choice([0, C, 2 * C]) for _ in range(m)]
elif kind == "one":
    need = [rng.randint(1, 3) for _ in range(m)]
    worth = [rng.randint(1, 20) for _ in range(m)]
elif kind == "large":
    need = [rng.randint(max(1, n // (3 * m)), max(1, n // m + 1)) for _ in range(m)]
    worth = [rng.randint(5000, 10000) for _ in range(m)]
elif kind == "dear":
    need = [rng.randint(1, 4) for _ in range(m)]
    worth = [rng.randint(0, 10) for _ in range(m)]
elif kind == "pairs":
    need = [2] * m
    worth = [10000] * m
elif kind == "never":
    need = [n for _ in range(m)]
    worth = [rng.randint(0, 10000) for _ in range(m)]
else:
    need = [rng.randint(1, 4) for _ in range(m)]
    worth = [rng.randint(0, 10) for _ in range(m)]
if kind == "pairs":
    seen = []
    while len(seen) < n:
        s = rng.randint(1, m)
        seen += [s] * rng.choice([1, 2, 2, 3])
    seen = seen[:n]
elif kind == "runs":
    seen = []
    while len(seen) < n:
        seen += [rng.randint(1, m)] * rng.randint(1, 6)
    seen = seen[:n]
elif kind == "cycle":
    seen = [i % m + 1 for i in range(n)]
else:
    seen = [rng.randint(1, m) for _ in range(n)]
print(n, m, L, C)
need = [min(n, x) for x in need]
print(*need)
print(*worth)
print(*seen)
