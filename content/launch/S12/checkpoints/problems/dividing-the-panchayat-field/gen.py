import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, kind = A[1], A[2]


def primitive(r):
    out = []
    for a in range(1, r + 1):
        for b in range(0, r + 1):
            if math.gcd(a, b) == 1:
                out.append((a, b))
    return out


def shape(n, kind):
    r = 3 if n <= 12 else 6 if n <= 60 else 260
    if kind == "huge":
        r = 260 if n > 1000 else 40
    half = primitive(r)
    full = half + [(-b, a) for a, b in half]
    banned = {(1, 0), (0, 1), (1, 1)}
    if n % 2:
        full = [v for v in full if v not in banned and (-v[0], -v[1]) not in banned]
    rng.shuffle(full)
    if kind == "flat":
        full.sort(key=lambda v: abs(v[1]) - abs(v[0]))
    pairs = (n - 3) // 2 if n % 2 else n // 2
    chosen = full[:pairs]
    vectors = list(chosen) + [(-a, -b) for a, b in chosen]
    if n % 2:
        vectors += [(1, 0), (0, 1), (-1, -1)]
    vectors.sort(key=lambda v: math.atan2(v[1], v[0]))
    pts = []
    cx, cy = 0, 0
    for a, b in vectors:
        pts.append((cx, cy))
        cx += a
        cy += b
    return pts


pts = shape(n, kind)
scale = 1
width = max(max(abs(a), abs(b)) for a, b in pts) or 1
if kind == "huge":
    scale = 9000000 // width
shear = rng.randint(0, 2) if kind != "huge" else 0
ox, oy = rng.randint(-100, 100), rng.randint(-100, 100)
pts = [(a * scale + shear * b * scale + ox, b * scale + oy) for a, b in pts]
if kind == "huge":
    mx = (max(a for a, b in pts) + min(a for a, b in pts)) // 2
    my = (max(b for a, b in pts) + min(b for a, b in pts)) // 2
    pts = [(a - mx, b - my) for a, b in pts]
turn = rng.randrange(n)
pts = pts[turn:] + pts[:turn]


def cross(o, p, q):
    return (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0])


total = sum(cross(pts[0], pts[i], pts[i + 1]) for i in range(1, n - 1))
if A[3] == "zero":
    d = 0
elif A[3] == "all":
    d = 10**15
elif A[3] == "half":
    d = total // 4
else:
    # exactly on the difference of some wall
    i = rng.randrange(n)
    step = rng.randint(2, n - 2) if n > 4 else 2
    seq = [pts[(i + k) % n] for k in range(step + 1)]
    part = sum(cross(seq[0], seq[k], seq[k + 1]) for k in range(1, len(seq) - 1))
    d = abs(2 * part - total) // 2
    if A[3] == "below" and d > 0:
        d -= 1
print(n, d)
for a, b in pts:
    print(a, b)
