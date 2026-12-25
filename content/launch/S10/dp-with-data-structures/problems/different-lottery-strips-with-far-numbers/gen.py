import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
if kind == "tiny":
    D = rng.randint(1, 3); a = arr(n, 1, 6)
elif kind == "zero":
    D = 0; a = arr(n, 1, 3)
elif kind == "one":
    D = 1; a = arr(n, 1, 3)
elif kind == "same":
    D = rng.randint(0, 1); a = [4] * n
elif kind == "huge":
    D = 10**9; a = arr(n, 1, 6)
elif kind == "edgegap":
    D = 3; a = [rng.choice((1, 4, 7, 6)) for _ in range(n)]
elif kind == "distinct":
    D = rng.randint(1, 4); a = perm(n)
elif kind == "distinctbig":
    D = rng.randint(1, 5); a = perm(n)
elif kind == "far":
    D = 0; a = arr(n, 1, 10**9)
elif kind == "few":
    D = 5; a = [rng.choice((1, 6, 11, 10**9)) for _ in range(n)]
else:
    D = rng.randint(1, 10**6); a = arr(n, 1, 10**9) if rng.random() < 0.5 else arr(n, 1, 10**7)
print(n, D)
print(*a)
