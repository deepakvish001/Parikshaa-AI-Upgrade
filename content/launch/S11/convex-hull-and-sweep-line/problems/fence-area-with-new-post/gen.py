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


big = kind in ("big", "bignear", "bigfar", "skew")
R = B if big else rng.choice([5, 8, 12])
S = R if not big else (B // 2 if kind == "bigfar" else B - 5)
poly = []
while len(poly) < 3:
    if big:
        pts = []
        for i in range(n):
            a = 6.283185307179586 * (i + rng.random() * 0.3) / n
            c, s = math.cos(a), math.sin(a)
            if kind == "skew":
                pts.append((int(S * (c * 0.7 + s * 0.69)), int(S * (c * 0.7 - s * 0.69))))
            else:
                pts.append((int(S * c), int(S * s)))
    elif kind == "square":
        pts = [(0, 0), (R, 0), (R, R), (0, R)]
    else:
        pts = [(rng.randint(0, R), rng.randint(0, R)) for _ in range(n)]
    poly = hull(pts)
shift = rng.randrange(len(poly))
poly = poly[shift:] + poly[:shift]
m = len(poly)
places = []
for _ in range(q):
    t = rng.randrange(7)
    i = rng.randrange(m)
    a, b = poly[i - 1], poly[i]
    if t == 0:
        places.append(b)
    elif t == 1:
        places.append((2 * b[0] - a[0], 2 * b[1] - a[1]))
    elif t == 2:
        d = poly[0]
        places.append((2 * d[0] - b[0], 2 * d[1] - b[1]))
    elif t == 3 and kind != "bignear":
        places.append((rng.choice([-B, B, 0]), rng.choice([-B, B, 0])) if big else (rng.randint(-R, 2 * R), rng.randint(-R, 2 * R)))
    elif t == 4:
        places.append((b[0] + rng.randint(-2, 2), b[1] + rng.randint(-2, 2)))
    else:
        k = rng.choice([1.0001, 1.01, 1.3]) if big else rng.choice([1.5, 2, -1])
        places.append((int(b[0] * k), int(b[1] * k)))
print(m, q)
for p in poly:
    print(*p)
for x, y in places:
    print(max(-B, min(B, x)), max(-B, min(B, y)))
