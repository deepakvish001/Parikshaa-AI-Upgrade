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
    a = arr(n, 1, min(n, 4))
elif kind == "two":
    a = arr(n, 1, min(n, 2))
elif kind == "one":
    a = [1] * n
elif kind == "distinct":
    a = perm(n)
elif kind == "pairs":
    a = [x for i in range(1, n // 2 + 1) for x in (i, i)] + [1] * (n % 2); rng.shuffle(a)
elif kind == "nested":
    half = [i + 1 for i in range(n // 2)]; a = half + half[::-1] + [1] * (n % 2)
elif kind == "cross":
    half = [i + 1 for i in range(n // 2)]; a = half + half + [1] * (n % 2)
elif kind == "some":
    a = arr(n, 1, min(n, max(2, n // 3)))
elif kind == "local":
    a = [i // 5 % n + 1 if rng.random() < 0.7 else rng.randint(1, min(n, 30)) for i in range(n)]
elif kind == "few":
    a = arr(n, 1, min(n, 300))
else:
    a = arr(n, 1, max(1, n // 2))
print(n)
print(*a)
