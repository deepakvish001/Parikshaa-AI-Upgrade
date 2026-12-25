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
base, how = kind.split("-")
if base == "even":
    half = max(2, n // 2)
    lim, vs = 1, []
    while len(vs) < half:
        lim += 1
        vs = [(a, b) for a in range(-lim, lim + 1) for b in range(0, lim + 1) if (b > 0 or a > 0) and math.gcd(a, b) == 1]
    vs.sort(key=lambda v: abs(v[0]) + v[1])
    vs = sorted(vs[:half], key=lambda v: math.atan2(v[1], v[0]))
    grow = rng.randint(1, 3) if half > 100 else rng.randint(1, 4)
    vs = [(a * grow, b * grow) for a, b in vs]
    vs = vs + [(-a, -b) for a, b in vs]
    px, py, pts = 0, 0, []
    for a, b in vs:
        pts.append((px, py))
        px, py = px + a, py + b
    mx = (min(p[0] for p in pts) + max(p[0] for p in pts)) // 2
    my = (min(p[1] for p in pts) + max(p[1] for p in pts)) // 2
    pts = [(a - mx, b - my) for a, b in pts]
else:
    c = 5 if base == "small" else 10**7
    while True:
        pts = hull([(rng.randint(-c, c), rng.randint(-c, c)) for i in range(n)])
        if len(pts) >= 3:
            break
if rng.random() < 0.5:
    pts.reverse()
s = rng.randrange(len(pts))
pts = pts[s:] + pts[:s]
n = len(pts)
k = {"all": n - 3, "none": 0, "one": min(1, n - 3), "any": rng.randint(0, n - 3), "half": (n - 3) // 2}[how]
print(n, k)
for a, b in pts:
    print(a, b)
