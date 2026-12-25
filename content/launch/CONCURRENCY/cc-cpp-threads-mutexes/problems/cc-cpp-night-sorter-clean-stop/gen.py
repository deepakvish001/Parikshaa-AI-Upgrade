import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for i in range(t):
    k = rng.randint(1, 6)
    m = rng.randint(0, 12)
    top = 20
    if kind == "idle":
        k, m = rng.randint(3, 6), rng.randint(0, 1)
    if kind == "one":
        k = 1
    if kind == "backlog":
        k, m = rng.randint(1, 6), rng.randint(20, 40)
    if kind == "big":
        k, m, top = 6, 500, 1000000000
    if kind == "plus":
        k, m, top = rng.randint(1, 6), 500, 1000000000
    values = [top if kind == "plus" else rng.randint(-top, top) for _ in range(m)]
    print(k, m, *values)
