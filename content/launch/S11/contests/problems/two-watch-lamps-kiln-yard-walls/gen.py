import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

n, q, kind = A[1], A[2], A[3]


def hull(points):
    points = sorted(set(points))

    def chain(seq):
        out = []
        for p in seq:
            while len(out) > 1 and (out[-1][0] - out[-2][0]) * (p[1] - out[-2][1]) - (out[-1][1] - out[-2][1]) * (p[0] - out[-2][0]) <= 0:
                out.pop()
            out.append(p)
        return out

    return chain(points)[:-1] + chain(points[::-1])[:-1]


if kind in ("small", "square", "triangle"):
    if kind == "square":
        s = rng.randint(1, 4)
        poly = [(0, 0), (s, 0), (s, s), (0, s)]
    else:
        poly = []
        while len(poly) < 3:
            k = 3 if kind == "triangle" else n
            poly = hull([(rng.randint(-5, 5), rng.randint(-5, 5)) for _ in range(k)])
    reach = 8
else:
    quarter = []
    r = 1
    need_count = max(1, n // 4)
    while len(quarter) < need_count:
        ring = [(x, r - x) for x in range(1, r + 1) if math.gcd(x, r - x) == 1]
        quarter += ring
        r += 1
    quarter = quarter[:need_count]
    scale = 1
    if kind == "wide":
        scale = 9000000 // max(1, sum(abs(x) + abs(y) for x, y in quarter))
    moves = []
    for x, y in quarter:
        moves += [(x * scale, y * scale), (-y * scale, x * scale), (-x * scale, -y * scale), (y * scale, -x * scale)]
    moves.sort(key=lambda v: math.atan2(v[1], v[0]))
    x = y = 0
    poly = []
    for dx, dy in moves:
        poly.append((x, y))
        x += dx
        y += dy
    cx = (min(p[0] for p in poly) + max(p[0] for p in poly)) // 2
    cy = (min(p[1] for p in poly) + max(p[1] for p in poly)) // 2
    poly = [(a - cx, b - cy) for a, b in poly]
    reach = min(10000000, 3 * max(max(abs(a), abs(b)) for a, b in poly) + 10)
m = len(poly)
start = rng.randrange(m)
poly = poly[start:] + poly[:start]


def lamp():
    pick = rng.randrange(10)
    i = rng.randrange(m)
    (ax, ay), (bx, by) = poly[i], poly[(i + 1) % m]
    g = math.gcd(abs(bx - ax), abs(by - ay))
    ux, uy = (bx - ax) // g, (by - ay) // g
    if pick == 0:
        return poly[i]
    if pick <= 2:
        t = rng.randint(-3 * g - 3, 3 * g + 3)
        p = (ax + t * ux, ay + t * uy)
    elif pick == 3:
        p = (ax + uy, ay - ux)
    elif pick == 4:
        p = ((ax + bx) // 2 + rng.randint(-1, 1), (ay + by) // 2 + rng.randint(-1, 1))
    elif pick == 5:
        c = [poly[0], poly[m // 3], poly[2 * m // 3]]
        p = (sum(v[0] for v in c) // 3 + rng.randint(-1, 1), sum(v[1] for v in c) // 3 + rng.randint(-1, 1))
    elif pick == 6:
        side = rng.choice((-1, 1))
        p = (side * reach, rng.randint(-reach, reach))
        if rng.random() < 0.5:
            p = (p[1], p[0])
    else:
        p = (rng.randint(-reach, reach), rng.randint(-reach, reach))
    return (max(-10000000, min(10000000, p[0])), max(-10000000, min(10000000, p[1])))


print(m, q)
for a, b in poly:
    print(a, b)
for _ in range(q):
    first = lamp()
    second = lamp()
    if rng.random() < 0.05:
        second = first
    if kind != "small" and rng.random() < 0.25:
        second = (-first[0], -first[1])
    print(first[0], first[1], second[0], second[1])
