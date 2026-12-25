import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
print(t)
for i in range(t):
    f = rng.randint(1, 16)
    k = rng.randint(0, hi)
    if kind == "big":
        k = hi
    elif kind == "edge":
        f = rng.randint(1, 4)
        k = f * 2 ** rng.randint(0, 3) + (i % 3) - 1
    elif kind == "one":
        f = 1
    print(f, k, *[10**9 if kind == "big" else rng.randint(1, 20) for _ in range(k)])
