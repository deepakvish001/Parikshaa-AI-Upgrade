import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, top, kind = A[1], A[2], A[3]
a = arr(n, 1, top)
if kind == "all":
    W = 2 * top
elif kind == "none":
    a = arr(n, top // 2 + 1, top)
    W = top
elif kind == "edge":
    low = min(a)
    W = min(10**9, low + rng.choice(a))
elif kind == "dup":
    a = [rng.choice([1, 2, 3, 4]) for _ in range(n)]
    W = rng.choice([3, 4, 5, 6])
elif kind == "one":
    a = [rng.randint(top // 2 + 2, top) for _ in range(n)]
    a[rng.randrange(n)] = 1
    W = top // 2 + 3
elif kind == "desc":
    a = sorted(a, reverse=True)
    W = top + min(a)
else:
    W = rng.randint(1, 2 * top)
print(n, min(W, 10**9))
print(*a)
