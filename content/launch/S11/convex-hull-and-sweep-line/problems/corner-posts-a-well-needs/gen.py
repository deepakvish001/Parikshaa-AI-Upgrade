import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, q, kind = A[1], A[2], A[3]
B = 10**7


def turn(a, b, c):
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def hull(pts):
    pts = sorted(set(pts))
    out = []
    for seq in (pts, pts[::-1]):
        part = []
        for p in seq:
            while len(part) >= 2 and turn(part[-2], part[-1], p) <= 0:
                part.pop()
            part.append(p)
        out += part[:-1]
    return out


big = kind in ("big", "bigin", "bigedge", "bigfar", "skew")
R = B if big else rng.choice([6, 8, 12])
poly = []
while len(poly) < 4:
    if big:
        pts = []
        for i in range(n):
            a = 6.283185307179586 * (i + rng.random() * 0.3) / n
            r = R - 2
            if kind == "skew":
                c, s = math.cos(a), math.sin(a)
                pts.append((int(r * (c * 0.7 + s * 0.69)), int(r * (c * 0.7 - s * 0.69))))
            else:
                pts.append((int(r * math.cos(a)), int(r * math.sin(a))))
    elif kind == "square":
        pts = [(0, 0), (R, 0), (R, R), (0, R)]
    else:
        pts = [(rng.randint(0, R), rng.randint(0, R)) for _ in range(n)]
    poly = hull(pts)
shift = rng.randrange(len(poly))
poly = poly[shift:] + poly[:shift]
m = len(poly)
wells = []
for _ in range(q):
    t = rng.randrange(8)
    i = rng.randrange(m)
    a, b, c = poly[i - 1], poly[i], poly[(i + 1) % m]
    if t == 0:
        wells.append(b)
    elif t == 1:
        wells.append(((a[0] + b[0]) // 2, (a[1] + b[1]) // 2))
    elif t == 2:
        wells.append(((a[0] + c[0]) // 2, (a[1] + c[1]) // 2))
    elif t in (3, 4):
        wells.append(((a[0] + 2 * b[0] + c[0]) // 4, (a[1] + 2 * b[1] + c[1]) // 4))
    elif t == 5 and kind != "bigin":
        wells.append((rng.randint(-R, R), rng.randint(-R, R)))
    else:
        d = poly[0]
        wells.append(((d[0] + b[0] + rng.randint(-1, 1)) // 2, (d[1] + b[1]) // 2))
wells = [(max(-B, min(B, x)), max(-B, min(B, y))) for x, y in wells]
print(m, q)
for p in poly + wells:
    print(*p)
