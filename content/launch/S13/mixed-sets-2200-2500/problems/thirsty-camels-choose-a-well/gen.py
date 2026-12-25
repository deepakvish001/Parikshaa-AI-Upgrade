import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, r, kind, big = A[1], A[2], A[3], A[4], A[5]
k = [rng.randint(0, big) for _ in range(m)]
c = [rng.randint(1, m) for _ in range(n)]
if kind == "all":
    c = [m] * n
if kind == "first":
    c = [1] * n
if kind == "two":
    c = [rng.choice([1, m]) for _ in range(n)]
if kind == "late":
    k = [0] * m
    k[-1] = big
if kind == "early":
    k = [0] * m
    k[0] = big
if kind == "holes":
    k = [x if rng.random() < 0.4 else 0 for x in k]
if kind in ("exact", "all") and big == 0:
    k = [0] * m
    for _ in range(n):
        k[rng.randrange(m)] += 1
if kind == "one":
    k = [1] * m
print(n, m, r)
print(*k)
print(*c)
