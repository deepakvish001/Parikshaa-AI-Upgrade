import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, hmax, wmax, kind = A[1:6]
h = [rng.randint(0, hmax) for _ in range(n)]
if kind == "tired":
    h = [hmax] * n
if kind == "free":
    h = [0] * n
print(n, m)
print(*h)
for i in range(m):
    u = rng.randint(1, n)
    v = rng.randint(1, n - 1)
    v += v >= u
    w = rng.randint(-wmax, wmax)
    if kind == "ring" and rng.randint(1, 4) > 1:
        u = rng.randint(1, n)
        v = u % n + 1
    elif kind == "hub" and rng.randint(1, 5) > 1:
        u, v = 1, rng.randint(2, n)
        if rng.randint(0, 1):
            u, v = v, u
    elif kind == "pay":
        w = rng.randint(1, wmax)
    elif kind == "tired":
        w = rng.randint(wmax // 2, wmax)
    elif kind == "cost":
        w = rng.choice([wmax, -1, -wmax // 4, -wmax // 3])
    elif kind == "max":
        w = wmax
    print(u, v, w)
