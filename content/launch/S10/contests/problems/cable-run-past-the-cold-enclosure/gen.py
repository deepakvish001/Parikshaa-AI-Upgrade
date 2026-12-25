import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, q, kind = A[1], A[2], A[3]
half_count = (n + 1) // 2
if n <= 100:
    reach = 6 if half_count < 20 else 12
else:
    reach = 2
    while True:
        total = sum(1 for x in range(-reach, reach + 1) for y in range(0, reach + 1)
                    if (y > 0 or x > 0) and math.gcd(x, y) == 1)
        if total >= half_count:
            break
        reach += 8
pool = [(x, y) for x in range(-reach, reach + 1) for y in range(0, reach + 1)
        if (y > 0 or x > 0) and math.gcd(x, y) == 1]
if kind == "box":
    pool = [(1, 0), (0, 1), (1, 1), (-1, 1), (2, 1), (1, 2), (-2, 1), (-1, 2)]
half_count = min(half_count, len(pool))
pool.sort(key=lambda v: (abs(v[0]) + abs(v[1]), rng.random()))
if n <= 100:
    chosen = rng.sample(pool, half_count)
else:
    chosen = pool[:half_count]
scale = 1
if kind == "huge":
    scale = max(1, 900000 // max(1, sum(abs(x) + abs(y) for x, y in chosen)))
chosen.sort(key=lambda v: math.atan2(v[1], v[0]))
steps = chosen + [(-x, -y) for x, y in chosen]
pts = []
x = y = 0
for a, b in steps:
    pts.append((x, y))
    x += a * scale
    y += b * scale
while len(pts) > n:
    pts.pop(rng.randrange(len(pts)))
n = len(pts)
cx = (min(p[0] for p in pts) + max(p[0] for p in pts)) // 2
cy = (min(p[1] for p in pts) + max(p[1] for p in pts)) // 2
pts = [(a - cx, b - cy) for a, b in pts]
for _ in range(rng.randrange(4)):
    pts = [(-b, a) for a, b in pts]
r = rng.randrange(n)
pts = pts[r:] + pts[:r]
size = max(max(abs(a), abs(b)) for a, b in pts)
LIM = 10**6

def clamp(v):
    return max(-LIM, min(LIM, v))

def one():
    how = rng.choice(["free", "edge", "vertex", "vertex", "near", "inside", "edge"])
    if kind == "deep":
        how = "inside"
    if kind == "short":
        how = rng.choice(["edge", "vertex"])
    w = size + 3
    if how == "free":
        return (rng.randint(-w, w), rng.randint(-w, w), rng.randint(-w, w), rng.randint(-w, w))
    if how == "inside":
        k = max(1, size // 4)
        return (rng.randint(-k, k), rng.randint(-k, k), rng.randint(-k, k), rng.randint(-k, k))
    i = rng.randrange(n)
    a, b = pts[i], pts[(i + 1) % n]
    if how == "edge":
        dx, dy = b[0] - a[0], b[1] - a[1]
        g = math.gcd(dx, dy)
        dx //= g
        dy //= g
        s, t = rng.sample(range(-4, g + 5), 2)
        return (a[0] + dx * s, a[1] + dy * s, a[0] + dx * t, a[1] + dy * t)
    dx, dy = 0, 0
    while dx == 0 and dy == 0:
        dx, dy = rng.randint(-3, 3), rng.randint(-3, 3)
    s, t = rng.sample(range(-3, 4), 2)
    ox = oy = 0
    if how == "near":
        ox, oy = rng.randint(-1, 1), rng.randint(-1, 1)
    return (a[0] + dx * s + ox, a[1] + dy * s + oy, a[0] + dx * t + ox, a[1] + dy * t + oy)

print(n, q)
for p in pts:
    print(*p)
for _ in range(q):
    run = tuple(clamp(v) for v in one())
    while run[0] == run[2] and run[1] == run[3]:
        run = tuple(clamp(v) for v in one())
    print(*run)
