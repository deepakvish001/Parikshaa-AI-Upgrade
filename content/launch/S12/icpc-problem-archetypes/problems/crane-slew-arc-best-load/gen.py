import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def turn(p, q):
    return (p[0] * q[0] - p[1] * q[1], p[0] * q[1] + p[1] * q[0])


def point(r):
    while True:
        p = (rng.randint(-r, r), rng.randint(-r, r))
        if p != (0, 0):
            return p


r = 3000
if kind in ("small", "negative", "axis", "same"):
    r = 3
a, b = point(r)
loads = []
if kind == "axis":
    a, b = rng.choice([(1, 0), (0, 1), (-1, 0), (0, -1), (2, 0), (1, 1)])
    for _ in range(n):
        p = rng.choice([(1, 0), (0, 1), (-1, 0), (0, -2), (3, 0), (1, 1), (-2, -2)])
        loads.append((p[0], p[1], rng.randint(-5, 5)))
elif kind == "same":
    rays = [point(2) for _ in range(3)]
    for _ in range(n):
        p = rng.choice(rays)
        loads.append((p[0], p[1], rng.randint(-9, 9)))
elif kind == "negative":
    for _ in range(n):
        p = point(r)
        loads.append((p[0], p[1], rng.randint(-9, 2)))
elif kind == "small":
    for _ in range(n):
        p = point(r)
        loads.append((p[0], p[1], rng.randint(-6, 9)))
elif kind == "edge":
    a, b = rng.choice([(1, 1), (3, 4), (-2, 5), (5, -2), (-7, -3), (12, 5)])
    step = (a, b)
    for k in range(n // 2):
        p = point(20 if k % 2 else 150)
        end = turn(p, step)
        loads.append((p[0], p[1], 10**9 if k == 0 else rng.randint(-3, 9)))
        loads.append((end[0], end[1], 10**9 if k == 0 else rng.randint(-3, 9)))
    if len(loads) < n:
        loads.append((1, 0, 1))
elif kind == "big":
    for _ in range(n):
        p = point(r)
        loads.append((p[0], p[1], rng.randint(10**9 - 5, 10**9)))
    a, b = 3000, -1
elif kind == "zero":
    a, b = 7, 0
    for _ in range(n):
        p = point(3)
        loads.append((p[0] * 5, p[1] * 5, rng.randint(-10**9, 10**9)))
else:
    for _ in range(n):
        p = point(r)
        loads.append((p[0], p[1], rng.randint(-10**9, 10**9)))
rng.shuffle(loads)
print(len(loads), a, b)
for row in loads:
    print(*row)
