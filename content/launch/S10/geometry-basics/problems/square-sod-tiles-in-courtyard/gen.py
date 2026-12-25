import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, kind = A[1], A[2]
def hull(pts):
    pts = sorted(set(pts))
    def half(seq):
        out = []
        for p in seq:
            while len(out) > 1 and (out[-1][0] - out[-2][0]) * (p[1] - out[-2][1]) - (out[-1][1] - out[-2][1]) * (p[0] - out[-2][0]) <= 0:
                out.pop()
            out.append(p)
        return out[:-1]
    return half(pts) + half(pts[::-1])
if kind == "box":
    c = 100000
    pts = [(-c, -c), (c, -c), (c, c), (-c, c)]
elif kind == "slant":
    c = 100000
    pts = [(-c, -c), (c, c - rng.randint(1, 9)), (c, c), (-c, -c + rng.randint(1, 9))]
elif kind == "kite":
    c = 100000
    pts = [(-c, rng.randint(-9, 9)), (rng.randint(-9, 9), -c), (c, rng.randint(-9, 9)), (rng.randint(-9, 9), c)]
elif kind == "many":
    half = n // 2
    vs, seen, lim = [], 0, 1
    while len(vs) < half:
        lim += 1
        vs = [(a, b) for a in range(-lim, lim + 1) for b in range(0, lim + 1) if (b > 0 or a > 0) and math.gcd(a, b) == 1]
    vs.sort(key=lambda v: abs(v[0]) + v[1])
    vs = sorted(vs[:half], key=lambda v: math.atan2(v[1], v[0]))
    vs = vs + [(-a, -b) for a, b in vs]
    px, py, pts = 0, 0, []
    for a, b in vs:
        pts.append((px, py))
        px, py = px + a, py + b
    mx = (min(p[0] for p in pts) + max(p[0] for p in pts)) // 2
    my = (min(p[1] for p in pts) + max(p[1] for p in pts)) // 2
    pts = [(a - mx, b - my) for a, b in pts]
else:
    c = 5 if kind == "small" else 100000
    while True:
        pts = hull([(rng.randint(-c, c), rng.randint(-c, c)) for i in range(n)])
        if len(pts) >= 3:
            break
if rng.random() < 0.5:
    pts.reverse()
s = rng.randrange(len(pts))
pts = pts[s:] + pts[:s]
print(len(pts))
for a, b in pts:
    print(a, b)
