import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        print(rng.randint(1, 9), rng.randint(0, 6), rng.randint(1, 12))
    elif kind == "flat":
        print(rng.randint(1, 20), 0, rng.randint(1, 20))
    elif kind == "one":
        print(rng.randint(1, 50), rng.randint(0, 50), rng.randint(1, 2))
    elif kind == "big":
        print(rng.randint(1, 10**6), rng.randint(0, 10**6), rng.randint(1, 10**6))
    else:
        print(10**6 - rng.randint(0, 3), 10**6 - rng.randint(0, 3), 10**6 - rng.randint(0, 3))
