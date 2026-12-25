import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
limit = (1 << 20) - 1
v = arr(n, 1, 20)
if kind == "tiny":
    x, k = arr(n, 0, 3), rng.randint(0, 3)
elif kind == "bits":
    x, k = arr(n, 0, 15), rng.randint(1, 15)
elif kind == "zero":
    x, k = arr(n, 0, 7), 0
elif kind == "exact":
    x = [rng.choice([0, 5]) for _ in range(n)]
    k = 5
elif kind == "none":
    x, k = arr(n, 0, 7), rng.randint(8, 20)
elif kind == "cheap":
    x, k = arr(n, 0, 15), rng.randint(8, 15)
    v = [rng.choice([1, 1, 50]) for _ in range(n)]
elif kind == "big":
    x, k = arr(n, 0, limit), rng.randint(limit // 2, limit)
    v = arr(n, 900000, 1000000)
elif kind == "heavy":
    x, k = arr(n, 0, limit), 1
    v = [1000000] * n
elif kind == "rare":
    x = [0] * n
    for i in range(0, n, max(1, n // 7)):
        x[i] = 1 << 19
    k = 1 << 19
    v = arr(n, 1, 1000000)
else:
    x, k = arr(n, 0, limit), limit
    v = arr(n, 1, 1000000)
print(n, k)
print(*x)
print(*v)
