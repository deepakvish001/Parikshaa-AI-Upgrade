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
small = n <= 12
top = 12 if small else 10**6
m = rng.randint(1, n)
c = rng.randint(1, max(1, n // 2))
values = arr(n, 1, top)
if small:
    labels = arr(n, 1, 3)
else:
    labels = arr(n, 1, 1000)
    c = rng.randint(1, 200)
    m = rng.randint(n // 4, n)
if kind == "one":
    labels = [7] * n
    c = rng.randint(1, n)
elif kind == "distinct":
    labels = [x * 3 for x in perm(n)]
    c = 1
elif kind == "same":
    values = [rng.randint(1, top)] * n
    c = 1
elif kind == "tight":
    c = 1
    m = n
elif kind == "open":
    c = n
    m = rng.randint(1, n)
elif kind == "all":
    c = n
    m = n
    values = arr(n, top - top // 100, top)
elif kind == "slow":
    c = n
    m = n
    values = sorted(values)
    labels = arr(n, 1, 10**6)
elif kind == "tail":
    labels = [1] * (n // 2) + list(range(2, n - n // 2 + 2))
    values = arr(n // 2, top - 1000, top) + arr(n - n // 2, 1, 1000)
    c = 2
    m = n // 2
print(n, m, c)
print(*values)
print(*labels)
