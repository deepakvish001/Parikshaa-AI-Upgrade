import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "mix":
    d = arr(n, 1, 9)
    c = arr(n, 1, max(5, 3 * n))
    r = arr(n, 0, 1)
elif kind == "few":
    d = arr(n, 1, 9)
    c = arr(n, 1, max(5, 4 * n))
    r = [1 if rng.random() < 0.2 else 0 for _ in range(n)]
elif kind == "none":
    d = arr(n, 1, 9)
    c = arr(n, 1, max(4, 2 * n))
    r = [0] * n
elif kind == "all":
    d = arr(n, 1, 9)
    c = arr(n, 3 * n, 6 * n)
    r = [1] * n
elif kind == "push":
    half = n // 2
    d = arr(half, 2, 5) + arr(n - half, 8, 20)
    top = sum(d[:half])
    c = arr(half, max(1, top - 2), top) + arr(n - half, top, top + 6)
    r = [0] * half + [1] * (n - half)
elif kind == "same":
    x = rng.randint(1, 4)
    d = [x] * n
    c = arr(n, 1, x * n)
    r = arr(n, 0, 1)
elif kind == "big":
    d = arr(n, 9000, 10**4)
    c = arr(n, 10**4, 10**9)
    r = [1 if rng.random() < 0.05 else 0 for _ in range(n)]
elif kind == "over":
    d = [10**4] * n
    c = [10**9] * n
    r = [1] * n
else:
    d = arr(n, 1, 10**4)
    s = sum(d)
    c = arr(n, s // 3, min(10**9, s))
    r = [1 if rng.random() < 0.1 else 0 for _ in range(n)]
print(n)
print(*d)
print(*c)
print(*r)
