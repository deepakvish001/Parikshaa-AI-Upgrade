import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
print(m, q)
for i in range(q):
    r = 1 if kind == "one" else rng.randint(1, m)
    if kind == "one":
        k = 4 if i == q - 1 else 1
    elif kind == "pops":
        k = rng.choice([1, 1, 2, 2, 2, 4])
    else:
        k = rng.choice([1, 1, 1, 2, 3, 4, 4])
    if k == 1:
        print(1, r, rng.randint(1, 999))
    else:
        print(k, r)
