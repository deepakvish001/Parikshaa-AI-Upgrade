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
k = rng.randint(1, min(n, 5 if n <= 20 else 20))
colours = rng.randint(2, max(2, n // 3))
col = arr(n, 1, min(n, colours))
if kind == "one":
    col = [1] * n
elif kind == "distinct":
    col = perm(n)
elif kind == "two":
    col = arr(n, 1, min(n, 2))
elif kind == "blocks":
    col = []
    while len(col) < n:
        c = rng.randint(1, min(n, 6))
        col += [c] * rng.randint(1, max(1, n // 6))
    col = col[:n]
elif kind == "cycle":
    m = rng.randint(2, max(2, min(n, 40)))
    col = [min(n, i % m + 1) for i in range(n)]
elif kind == "mirror":
    half = arr((n + 1) // 2, 1, min(n, 8))
    col = (half + half[::-1])[:n]
elif kind == "max":
    k = min(n, 20)
    col = arr(n, 1, min(n, 50))
elif kind == "pairs":
    k = min(n, 20)
    col = [i % (n // 2 + 1) + 1 for i in range(n)]
    col = [min(n, c) for c in col]
elif kind == "full":
    k = min(n, 20)
    col = [1] * n
print(n, k)
print(*col)
