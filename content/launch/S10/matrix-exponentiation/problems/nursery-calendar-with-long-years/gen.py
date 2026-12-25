import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


top, mt, kt, v, kind = A[1], A[2], A[3], A[4], A[5]
m, n, k = rng.randint(1, mt), rng.randint(0, top), rng.randint(1, kt)
d, y, g = [rng.randint(0, v) for _ in range(3)]
c = arr(m, 0, v)
if kind == "max":
    m, n, k, d, y, g = mt, top, kt, v, v, v
    c = [v - rng.randint(0, 9) for _ in range(m)]
elif kind == "yearly":
    k = 1
elif kind == "edge":
    blocks = rng.randint(1, max(1, top // (k * m + 1)))
    n = min(top, blocks * (k * m + 1) - rng.randint(0, 2))
elif kind == "longend":
    n = min(top, rng.randint(1, 3) * (k * m + 1) - 1)
elif kind == "far":
    n = top - rng.randint(0, 5)
elif kind == "zeros":
    c = [rng.randint(0, 1) for _ in range(m)]
    y = 0
elif kind == "tinyblock":
    m, k, n = 1, 1, top - rng.randint(0, 3)
    c = arr(m, 0, v)
elif kind == "longyear":
    m, k = mt, kt
    n = top - rng.randint(0, 3)
    c = arr(m, 0, v)
print(m, n, k, d, y, g)
print(*c)
