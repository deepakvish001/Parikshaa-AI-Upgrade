import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

n, kind = A[1], A[2]


def hull(points):
    points = sorted(set(points))

    def half(seq):
        out = []
        for p in seq:
            while len(out) > 1 and (out[-1][0] - out[-2][0]) * (p[1] - out[-2][1]) - (out[-1][1] - out[-2][1]) * (p[0] - out[-2][0]) <= 0:
                out.pop()
            out.append(p)
        return out[:-1]

    return half(points) + half(points[::-1])


def on_oval(count, a, b, angles):
    return hull([(round(a * math.cos(t)), round(b * math.sin(t))) for t in angles])


while True:
    if kind == "small":
        pts = hull([(rng.randint(-8, 8), rng.randint(-8, 8)) for _ in range(n)])
    elif kind == "oval":
        a, b = rng.randint(10**5, 10**7), rng.randint(10**5, 10**7)
        pts = on_oval(n, a, b, [rng.random() * 6.283185307 for _ in range(n)])
    elif kind == "round":
        pts = on_oval(n, 10**7, 10**7, [6.283185307 * k / n for k in range(n)])
    elif kind == "symmetric":
        half = [(rng.randint(-30, 30), rng.randint(0, 30)) for _ in range(n)]
        pts = hull(half + [(-x, -y) for x, y in half])
    elif kind == "sharp":
        pts = hull([(-(10**7), 0), (10**7, 0), (10**7, 1)] + [(rng.randint(-(10**7), 10**7), rng.randint(2, 50)) for _ in range(n)])
    elif kind == "half":
        pts = on_oval(n, 10**7, 10**7, [3.14159265 * k / n for k in range(n + 1)])
    else:
        side = 10**7
        pts = [(-side, -side), (side, -side), (side, side), (-side, side)] if kind == "square" else [(-side, -side), (side, -side), (0, side)]
    if len(pts) >= 3:
        break

m = len(pts)
mode = rng.randrange(3)
if kind in ("square", "triangle"):
    mode = 0
p = None
for attempt in range(2000):
    if mode == 0:
        xs = [x for x, y in pts]
        ys = [y for x, y in pts]
        q = (rng.randint(min(xs), max(xs)), rng.randint(min(ys), max(ys)))
    else:
        a, b, c = pts[0], pts[rng.randrange(1, m - 1)], None
        i = rng.randrange(m)
        a, b, c = pts[i], pts[(i + 1) % m], pts[(i + m // 2) % m]
        w = [rng.randint(30, 60), rng.randint(30, 60), 1 if mode == 1 else rng.randint(20, 60)]
        q = tuple((w[0] * a[k] + w[1] * b[k] + w[2] * c[k]) // sum(w) for k in (0, 1))
    if all((pts[(i + 1) % m][0] - pts[i][0]) * (q[1] - pts[i][1]) - (pts[(i + 1) % m][1] - pts[i][1]) * (q[0] - pts[i][0]) > 0 for i in range(m)):
        p = q
        break
    if attempt > 20:
        mode = 3
if p is None:
    p = (sum(x for x, y in pts) // m, sum(y for x, y in pts) // m)
    inside = all((pts[(i + 1) % m][0] - pts[i][0]) * (p[1] - pts[i][1]) - (pts[(i + 1) % m][1] - pts[i][1]) * (p[0] - pts[i][0]) > 0 for i in range(m))
    if not inside:
        pts, p, m = [(-9, -9), (9, -9), (0, 9)], (0, 0), 3
start = rng.randrange(m)
pts = pts[start:] + pts[:start]
print(m, p[0], p[1])
for x, y in pts:
    print(x, y)
