import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, k, kind = A[1], A[2], A[3]
if kind == "one":
    c = [1] * m
elif kind == "few":
    c = arr(m, 1, 3)
elif kind == "peak":
    c = [1] * m
    c[rng.randrange(m)] = rng.randint(3, 6)
elif kind == "equal":
    c = [4] * m
elif kind == "billion":
    c = [10**9] * m
elif kind == "mixed":
    c = [rng.randint(1, 10 ** rng.randint(0, 9)) for _ in range(m)]
else:
    c = arr(m, 1, 10**9)
print(m, k)
print(*c)
