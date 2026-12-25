import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    k, m = rng.randint(1, 6), rng.randint(1, 14)
    if kind == "ends":
        k, m = rng.randint(3, 6), rng.randint(10, 24)
    if kind == "two":
        k = 2
    if kind == "one":
        k = 1
    if kind == "short":
        m = rng.randint(1, k)
    if kind == "long":
        k, m = rng.randint(4, 6), 90
    print(k, m)
