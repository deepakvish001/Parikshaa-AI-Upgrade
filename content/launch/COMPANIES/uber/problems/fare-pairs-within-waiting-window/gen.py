import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "full":
    m = 2
    w = 100000
    t = arr(n, 0, 100000)
    f = [2 * rng.randint(0, 50000) for _ in range(n)]
elif kind == "same":
    m = 100000
    w = 0
    t = [7] * n
    f = [50000] * n
elif kind == "dense":
    # many bookings in one window: a scan of the window is quadratic
    m = 7
    w = 100000
    t = arr(n, 0, 9)
    f = arr(n, 0, 9)
elif kind == "wide":
    m = rng.randint(1, 50)
    w = rng.randint(50000, 100000)
    t = arr(n, 0, 100000)
    f = arr(n, 0, 100000)
elif kind == "narrow":
    m = 3
    w = rng.randint(0, 3)
    t = arr(n, 0, max(1, n // 5))
    f = arr(n, 0, 100000)
elif kind == "line":
    m = 10
    w = 5
    t = [(n - 1 - i) % 100001 for i in range(n)]
    f = [5 * rng.randint(0, 100) for _ in range(n)]
else:
    m = rng.randint(1, 8)
    w = rng.randint(0, 10)
    t = arr(n, 0, 15)
    f = arr(n, 0, 12)
print(n, m, w)
print(*t)
print(*f)
