import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, kind = A[1], A[2]
def out(a, b, pts):
    print(a[0], a[1], b[0], b[1])
    print(len(pts))
    for p in pts:
        print(p[0], p[1])
if kind in ("small", "line", "grid"):
    r = 3 if kind != "grid" else 6
    while True:
        a = (rng.randint(-r, r), rng.randint(-r, r))
        b = (rng.randint(-r, r), rng.randint(-r, r))
        if a != b:
            break
    pts = []
    for i in range(n):
        if kind == "line" and rng.random() < 0.6:
            k = rng.randint(-2, 2)
            pts.append((a[0] + k * (b[0] - a[0]), a[1] + k * (b[1] - a[1])))
        else:
            pts.append((rng.randint(-r, r), rng.randint(-r, r)))
    out(a, b, pts)
elif kind == "big":
    B = 10**9
    a = (rng.randint(-B, B), rng.randint(-B, B))
    b = (rng.randint(-B, B), rng.randint(-B, B))
    out(a, b, [(rng.randint(-B, B), rng.randint(-B, B)) for i in range(n)])
elif kind == "corners":
    B = 10**9
    out((-B, -B), (B, B), [(B, -B) if rng.random() < 0.5 else (-B, B) for i in range(n)])
elif kind in ("along", "alongsame"):
    B = 10**9
    pts = [(0, 1)]
    for i in range(n - 2):
        v = rng.randint(-B, B)
        pts.append((v, 0))
    pts.append((0, -1) if kind == "along" else (0, 1))
    out((-B, 0), (B, 0), pts[:n])
elif kind == "near":
    def ext(p, q):
        if q == 0:
            return p, 1, 0
        g, s, t = ext(q, p % q)
        return g, t, s - (p // q) * t
    while True:
        dx = rng.randint(3 * 10**8, 49 * 10**7)
        dy = rng.randint(3 * 10**8, 49 * 10**7)
        g, s, t = ext(dx, dy)
        if g == 1:
            break
    py, px = s % dy, 0
    px = (dx * py - 1) // dy
    assert dx * py - dy * px == 1
    pts = []
    for i in range(n):
        sign = rng.choice([1, -1, 1, -1, 0])
        k = rng.choice([0, 0, 1, -1]) if sign else rng.choice([0, 1, -1])
        pts.append((sign * px + k * dx, sign * py + k * dy))
    out((0, 0), (dx, dy), pts)
