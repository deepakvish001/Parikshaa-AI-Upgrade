import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, v, kind = A[1], A[2], A[3]
x, y, p, q = [rng.randint(0, v) for _ in range(4)]
f, g, c = [rng.randint(1, top) for _ in range(3)]
if kind == "max":
    x = y = p = q = v
    f = g = c = top
elif kind == "far":
    f, g, c = [top - rng.randint(0, 5) for _ in range(3)]
elif kind == "eig1":
    p = rng.randint(8, 1000000000)
    q = 1000000008 - p
    if q > 1000000000:
        p = rng.randint(100, 900000000)
        q = 1000000008 - p
elif kind == "stuck":
    p, q = 1, 0
elif kind == "swap":
    p, q = 0, 1
    g = 2 * rng.randint(1, max(1, top // 2))
elif kind == "one":
    c = 1
elif kind == "everyday":
    f, g = 1, 1
elif kind == "zerorule":
    p = q = 0
elif kind == "ones":
    x, y, p, q = [rng.randint(0, 2) for _ in range(4)]
print(x, y, p, q, f, g, c)
