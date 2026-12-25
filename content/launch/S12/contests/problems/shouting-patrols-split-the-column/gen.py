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


n, k, kind = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 1, n)
elif kind == "one":
    a = [1] * n
elif kind == "two":
    a = arr(n, 1, min(n, 2))
elif kind == "few":
    a = arr(n, 1, max(1, min(n, rng.randint(3, 30))))
elif kind == "distinct":
    a = perm(n)
elif kind == "twice":
    half = perm((n + 1) // 2)
    a = (half + half)[:n]
elif kind == "mirror":
    half = perm((n + 1) // 2)
    a = (half + half[::-1])[:n]
elif kind == "blocks":
    a = []
    while len(a) < n:
        a += [rng.randint(1, max(1, min(n, 8)))] * rng.randint(1, max(1, n // 12))
    a = a[:n]
elif kind == "skew":
    a = [1 if rng.random() < 0.7 else rng.randint(1, n) for _ in range(n)]
elif kind == "ends":
    edge = max(1, n // 8)
    a = [1] * edge + [rng.randint(1, n) for _ in range(n - 2 * edge)] + [1] * edge
    a = a[:n]
    n = len(a)
print(n, min(k, n))
print(*a)
