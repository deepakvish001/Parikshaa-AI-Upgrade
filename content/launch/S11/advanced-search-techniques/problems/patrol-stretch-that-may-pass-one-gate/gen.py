import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, L, kind = A[1], A[2], A[3]
L = max(2, min(L, n))
if kind == "small":
    a, b = arr(n, 0, 9), arr(n, 1, 9)
elif kind == "zero":
    a = [0 if rng.random() < 0.85 else rng.randint(1, 4) for _ in range(n)]
    b = arr(n, 1, 5)
elif kind == "bad":
    a, b = arr(n, 5, 9), arr(n, 1, 3)
    for i in range(0, n, max(2, L)):
        a[i], b[i] = 0, rng.randint(7, 9)
elif kind == "same":
    a, b = [4] * n, [6] * n
elif kind == "big":
    a, b = arr(n, 0, 500), arr(n, 1, 500)
elif kind == "near":
    a, b = arr(n, 496, 500), arr(n, 496, 500)
elif kind == "long":
    a = [rng.randint(499, 500) if i % 2 else rng.randint(0, 1) for i in range(n)]
    b = [rng.randint(1, 2) if i % 2 else rng.randint(499, 500) for i in range(n)]
    for i in range(n // 4, 3 * n // 4):
        a[i], b[i] = rng.randint(490, 500), rng.randint(495, 500)
elif kind == "climb":
    b = arr(n, 400, 500)
    a = [min(500, b[i] * (i + 1) // n) for i in range(n)]
else:
    a, b = [500] * n, [1] * n
    a[n // 2], b[n // 2] = 0, 500
print(n, L)
print(*a)
print(*b)
