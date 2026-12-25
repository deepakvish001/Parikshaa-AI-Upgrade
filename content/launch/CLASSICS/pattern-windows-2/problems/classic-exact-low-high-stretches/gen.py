import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**9
if kind == "all":
    v = rng.randint(1, top)
    lo, hi = v, v
    a = [v] * n
elif kind == "same":
    lo = hi = 3
    a = [rng.choice([2, 3, 3, 3, 4]) for _ in range(n)]
elif kind == "ends":
    lo, hi = 2, 5
    a = [rng.choice([2, 5]) for _ in range(n)]
elif kind == "low":
    lo, hi = 5, 8
    a = [rng.choice([1, 5, 6, 8]) for _ in range(n)]
elif kind == "high":
    lo, hi = 3, 6
    a = [rng.choice([3, 4, 6, 9]) for _ in range(n)]
elif kind == "none":
    lo, hi = 2, 7
    a = [rng.choice([2, 3, 4]) for _ in range(n)]
elif kind == "far":
    lo, hi = 1, top
    a = [rng.randint(2, top - 1) for _ in range(n)]
    a[0] = 1
    a[-1] = top
elif kind == "rare":
    lo, hi = 10, 20
    a = arr(n, 10, 20)
elif kind == "wide":
    lo, hi = 1, top
    a = [rng.choice([1, top, top - 1, 2]) for _ in range(n)]
else:
    lo, hi = sorted([rng.randint(1, 6), rng.randint(1, 6)])
    a = arr(n, 1, 6)
print(n, lo, hi)
print(*a)
