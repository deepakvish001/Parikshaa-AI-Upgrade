import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    m = rng.randint(1, 4)
    c = [rng.randint(0, 2) for _ in range(m)]
    if sum(c) == 0:
        c[0] = 1
elif kind == "nofirst":
    m = rng.randint(2, 4)
    c = [0] + [rng.randint(1, 2) for _ in range(m - 1)]
elif kind == "one":
    c = [rng.randint(1, 8)]
elif kind == "distinct":
    c = [1] * rng.randint(2, 7)
elif kind == "two":
    c = [rng.randint(1, 4), rng.randint(1, 4)]
elif kind == "many":
    c = [1] * 2000
elif kind == "halves":
    c = [1001, 999]
elif kind == "mixed":
    c = [rng.randint(1, 20) for _ in range(150)]
    c = c + [2000 - sum(c)] if sum(c) < 2000 else c[:50]
elif kind == "zeros":
    c = [500] + [0] * 1999
    c[1999] = 1500
else:
    c = [10] * 200
print(len(c))
print(*c)
