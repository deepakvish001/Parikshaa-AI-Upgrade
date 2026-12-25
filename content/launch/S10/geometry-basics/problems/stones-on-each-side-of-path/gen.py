import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
kind, n, q = A[1], A[2], A[3]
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
if kind == "ring":
    half = n // 2
    lim, vs = 1, []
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
    grow = 5000000 // max(1, max(max(abs(p[0] - mx), abs(p[1] - my)) for p in pts))
    pts = [((a - mx) * grow, (b - my) * grow) for a, b in pts]
else:
    c = 4 if kind == "small" else 10**7
    while True:
        pts = hull([(rng.randint(-c, c), rng.randint(-c, c)) for i in range(n)])
        if len(pts) >= 3:
            break
s = rng.randrange(len(pts))
pts = pts[s:] + pts[:s]
n = len(pts)
L = 10**7
def ok(p):
    return abs(p[0]) <= L and abs(p[1]) <= L
paths = []
while len(paths) < q:
    mode = rng.randrange(6)
    i = rng.randrange(n)
    a = pts[i]
    if mode == 0:
        b = pts[(i + 1) % n]
    elif mode == 1:
        b = pts[rng.randrange(n)]
    elif mode == 2:
        d = (pts[(i + 1) % n][0] - a[0], pts[(i + 1) % n][1] - a[1])
        other = pts[rng.randrange(n)]
        a, b = other, (other[0] + d[0], other[1] + d[1])
    elif mode == 3:
        b = (a[0] + rng.choice([-1, 0, 1]), a[1] + rng.choice([-1, 0, 1]))
    else:
        c = 6 if kind == "small" else L // 2
        a = (rng.randint(-c, c), rng.randint(-c, c))
        b = (rng.randint(-c, c), rng.randint(-c, c))
    if rng.random() < 0.5:
        a, b = b, a
    if a != b and ok(a) and ok(b):
        paths.append(a + b)
print(n, len(paths))
for p in pts:
    print(p[0], p[1])
for p in paths:
    print(*p)
