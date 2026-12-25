import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n = A[1], A[2]
if kind == "random":
    a = arr(n, 0, 8)
    b = arr(n, 0, 8)
elif kind == "two":
    a = [rng.choice((0, 8)) for _ in range(n)]
    b = [rng.choice((0, 8)) for _ in range(n)]
elif kind == "planted":
    a = arr(n, 0, 8)
    r = rng.randrange(n)
    b = [a[(i + r) % n] for i in range(n)]
elif kind == "near":
    a = arr(n, 0, 8)
    r = rng.randrange(n)
    b = [a[(i + r) % n] for i in range(n)]
    for _ in range(3):
        i = rng.randrange(n)
        b[i] = max(0, b[i] - 1)
elif kind == "period":
    p = rng.choice((1, 2, 3, 4, 5))
    pa = arr(p, 0, 8)
    pb = arr(p, 0, 8)
    a = [pa[i % p] for i in range(n)]
    b = [pb[i % p] for i in range(n)]
elif kind == "tall":
    a = [8] * n
    b = [0] * n
elif kind == "fits":
    a = arr(n, 0, 3)
    b = arr(n, 3, 8)
elif kind == "spike":
    a = [0] * n
    b = [8] * n
    a[rng.randrange(n)] = 8
    for _ in range(max(1, n // 3)):
        b[rng.randrange(n)] = 0
else:
    a = [8 if i < n // 2 else 0 for i in range(n)]
    b = [8 if i >= n // 3 else 0 for i in range(n)]
print(n)
print(*a)
print(*b)
