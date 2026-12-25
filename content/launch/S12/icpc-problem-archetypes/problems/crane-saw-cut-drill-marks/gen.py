import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
from math import gcd, atan2


def hull(points):
    points = sorted(set(points))
    out = []
    for part in (points, points[::-1]):
        chain = []
        for p in part:
            while len(chain) > 1 and (chain[-1][0] - chain[-2][0]) * (p[1] - chain[-2][1]) - (chain[-1][1] - chain[-2][1]) * (p[0] - chain[-2][0]) <= 0:
                chain.pop()
            chain.append(p)
        out += chain[:-1]
    return out


if kind in ("small", "tiny", "wide"):
    r = {"small": 7, "tiny": 3, "wide": 10**6}[kind]
    while True:
        poly = hull([(rng.randint(-r, r), rng.randint(-r, r)) for _ in range(n)])
        if len(poly) >= 4:
            break
elif kind == "box":
    r = 10**6
    poly = [(-r, -r), (r, -r), (r, r - n), (-r, r)]
elif kind == "slant":
    poly = [(-10**6, -10**6), (-999000, -10**6), (10**6, 999999), (999000, 10**6)]
else:
    half = (n + 1) // 2
    radius = int((half / 0.95) ** 0.5 * 1.15) + 6
    vecs = []
    for x in range(-radius, radius + 1):
        for y in range(0, radius + 1):
            if (y > 0 or x > 0) and x * x + y * y <= radius * radius and gcd(x, y) == 1:
                vecs.append((x, y))
    vecs.sort(key=lambda v: (v[0] * v[0] + v[1] * v[1], v))
    chosen = rng.sample(vecs[:half + half // 8 + 1], half)
    chosen += [(-x, -y) for x, y in chosen]
    chosen.sort(key=lambda v: atan2(v[1], v[0]))
    poly = []
    x = y = 0
    for dx, dy in chosen:
        poly.append((x, y))
        x += dx
        y += dy
    xs = [p[0] for p in poly]
    ys = [p[1] for p in poly]
    mx, my = (min(xs) + max(xs)) // 2, (min(ys) + max(ys)) // 2
    poly = [(a - mx, b - my) for a, b in poly]
    if kind == "shear":
        poly = [(a + b, b) for a, b in poly]
    if len(poly) > n:
        poly.pop(rng.randrange(len(poly)))
start = rng.randrange(len(poly))
poly = poly[start:] + poly[:start]
print(len(poly))
for a, b in poly:
    print(a, b)
