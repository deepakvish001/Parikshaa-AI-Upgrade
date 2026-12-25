import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
m = rng.randint(2, 4) if n < 30 else 8
if kind == "one":
    m = 1
every = [(a, b) for a in range(1, m + 1) for b in range(a + 1, m + 1)]
pairs = [p for p in every if rng.random() < 0.5]
row = arr(n, 1, m)
if kind == "none":
    pairs = []
if kind == "all":
    pairs = every
if kind == "path":
    pairs = [(a, a + 1) for a in range(1, m)]
if kind == "dense":
    pairs = [p for p in every if rng.random() < 0.85]
if kind == "star":
    pairs = [(a, m) for a in range(1, m)]
if kind == "desc":
    row = sorted(row, reverse=True)
if kind == "bigfirst":
    row = [m] * (n // 2) + [rng.randint(1, max(1, m - 1)) for _ in range(n - n // 2)]
    pairs = [(a, m) for a in range(2, m)]
if kind == "allbig":
    pairs = every
    row = sorted(row, reverse=True)
rng.shuffle(pairs)
pairs = [(a, b) if rng.random() < 0.5 else (b, a) for a, b in pairs]
print(len(row), m, len(pairs))
print(*row)
for a, b in pairs:
    print(a, b)
