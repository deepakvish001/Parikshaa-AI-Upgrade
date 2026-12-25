import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, m = A[2], A[3]
top = 1000000 if kind == "wide" else (3 if kind == "dup" else 30)


def stack(k):
    return sorted(rng.randint(1, top) for _ in range(k))


a, b = stack(n), stack(m)
if kind == "same":
    b = list(a)
    m = n
elif kind == "after":
    a = sorted(rng.randint(500, 900) for _ in range(n))
    b = sorted(rng.randint(1, 400) for _ in range(m))
elif kind == "alt":
    a = [2 * i + 1 for i in range(n)]
    b = [2 * i + 2 for i in range(m)]
elif kind == "one":
    a = [7] * n
    b = [7] * m
print(n, *a)
print(m, *b)
