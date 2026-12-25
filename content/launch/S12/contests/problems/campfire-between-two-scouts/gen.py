import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 10**9
pts = []
fx = fy = 0
if kind == "small":
    k = rng.choice([1, 2, 3])
    fx, fy = rng.randint(-2, 2), rng.randint(-2, 2)
    while len(pts) < n:
        dx, dy = rng.randint(-k, k), rng.randint(-k, k)
        if dx or dy:
            pts.append((fx + dx, fy + dy))
elif kind == "line":
    fx, fy = rng.randint(-3, 3), rng.randint(-3, 3)
    a, b = rng.choice([(1, 0), (0, 1), (1, 1), (2, -3)])
    while len(pts) < n:
        t = rng.choice([-4, -3, -2, -1, 1, 2, 3, 4])
        pts.append((fx + a * t, fy + b * t))
elif kind == "stacked":
    pts = [rng.choice([(1, 1), (-1, -1)]) for _ in range(n)]
elif kind == "oneside":
    pts = [(rng.randint(1, 3), 0) for _ in range(n)]
elif kind == "random":
    fx, fy = rng.randint(-B, B), rng.randint(-B, B)
    while len(pts) < n:
        p = (rng.randint(-B, B), rng.randint(-B, B))
        if p != (fx, fy):
            pts.append(p)
elif kind == "dense":
    while len(pts) < n:
        p = (rng.randint(-20, 20), rng.randint(-20, 20))
        if p != (0, 0):
            pts.append(p)
elif kind == "halves":
    pts = [((i % 2 * 2 - 1) * rng.randint(1, B), 0) for i in range(n)]
elif kind == "vertical":
    pts = [(0, (i % 2 * 2 - 1) * rng.randint(1, B)) for i in range(n)]
elif kind == "near":
    fx, fy = 0, 0
    for i in range(n):
        k = B - rng.randint(0, 3 if i % 3 else 200)
        s = 1 if i % 2 else -1
        pts.append((s * k, s * (k - 1)))
elif kind == "corners":
    pts = [(B, B) if i % 2 else (-B, -B) for i in range(n)]
elif kind == "farfire":
    fx, fy = B - 1, 1 - B
    for i in range(n):
        if i % 2:
            pts.append((B, -B))
        else:
            k = rng.choice([1, B, 2 * B - 1, rng.randint(1, 2 * B - 1)])
            pts.append((fx - k, fy + k))
elif kind == "rays":
    dirs = [(a, b) for a in range(-3, 4) for b in range(-3, 4) if a or b]
    for i in range(n):
        a, b = rng.choice(dirs)
        t = rng.randint(1, 10**8)
        pts.append((a * t, b * t))
print(n, fx, fy)
for x, y in pts:
    print(x, y)
