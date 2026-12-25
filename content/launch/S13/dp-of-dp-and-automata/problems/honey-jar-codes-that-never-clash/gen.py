import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

p, q, kind = A[1], A[2], A[3]
if kind == "any":
    p, q = rng.randint(1, p), rng.randint(1, q)
elif kind == "six":
    p, q = 10 * rng.randint(0, p // 10 - 1) + 6, rng.randint(q // 2, q)
elif kind == "nice":
    p, q = rng.choice([2, 3, 5, 9, 10, 12, 20, 99, 100, 101 - 2, 110, 25, 50, 8]), rng.randint(q // 2, q)
elif kind == "one":
    p = 10 * rng.randint(0, p // 10 - 1) + 1
elif kind == "ten":
    p, q = 10 * rng.randint(1, p // 10), rng.randint(q // 2, q)
print(p, q)
