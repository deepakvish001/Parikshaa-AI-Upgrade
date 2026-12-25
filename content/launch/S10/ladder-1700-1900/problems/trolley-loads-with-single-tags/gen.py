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


n, K, F, kind = A[1], A[2], A[3], A[4]
if kind == "random":
    f = arr(n, 1, max(2, n // 3))
elif kind == "few":
    f = arr(n, 1, min(n, 3))
elif kind == "one":
    f = [1] * n
elif kind == "all":
    f = perm(n)
elif kind == "cycle":
    m = rng.randint(2, max(2, min(n, 60)))
    f = [1 + i % min(n, m) for i in range(n)]
elif kind == "pairs":
    f = [1 + min(n - 1, i // 2) for i in range(n)]
else:  # one flight comes back often between others
    f = [1 if rng.random() < 0.35 else rng.randint(1, n) for _ in range(n)]
print(n, K, F)
print(*f)
