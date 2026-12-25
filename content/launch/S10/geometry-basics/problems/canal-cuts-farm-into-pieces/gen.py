import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, kind = A[1], A[2]
def out(pts):
    s = rng.randrange(len(pts))
    pts = pts[s:] + pts[:s]
    if rng.random() < 0.5:
        pts.reverse()
    print(len(pts))
    for x, y in pts:
        print(x, y)
base, turned = (kind.split("-") + [""])[:2]
k = max(2, n // 2)
def pair(i):
    if base == "small":
        b = rng.randint(-3, 2)
        return b, rng.randint(b + 1, 3)
    if base == "flat":
        b = rng.choice([-1, 0, 0])
        return b, rng.choice([0, 1]) if b < 0 else 1
    if base == "comb":
        return -5, 5 if i % 2 else -1
    if base == "comblow":
        return -5, 5 if i % 2 else -1
    if base == "notch":
        return -3, 3 if i % 2 else 0
    if base == "peak":
        return -3 if i % 2 else 0, 3
    if base == "tips":
        return 0 if i % 2 else 3, 6
    if base == "under":
        return -6, 0 if i % 2 else -3
    if base == "steep":
        return -10**6 + rng.randint(0, 5), 10**6 - rng.randint(0, 5) if i % 2 else -10**6 + rng.randint(6, 12)
    b = rng.randint(-10**6, 10**6 - 1)
    return b, rng.randint(b + 1, 10**6)
if base == "star":
    r = 4 if n <= 20 else 40
    while True:
        cy = rng.randint(-1, 1)
        seen = {}
        for i in range(400):
            a, b = rng.randint(-r, r), rng.randint(-r, r)
            if (a, b) != (0, 0):
                g = math.gcd(a, b)
                seen.setdefault((a // g, b // g), (a, b))
            if len(seen) == n:
                break
        vs = sorted(seen.values(), key=lambda v: math.atan2(v[1], v[0]))
        if len(vs) >= 3 and all(vs[i - 1][0] * vs[i][1] - vs[i - 1][1] * vs[i][0] > 0 for i in range(len(vs))):
            break
    pts = [(a, b + cy) for a, b in vs]
else:
    step = 1 if base == "small" or base == "flat" else max(1, min(60, 1900000 // k))
    x0 = -step * k // 2
    bottom, top = [], []
    for i in range(k):
        b, t = pair(i)
        bottom.append((x0 + i * step, b))
        top.append((x0 + i * step, t))
    pts = bottom + top[::-1]
if turned == "t":
    pts = [(y, x) for x, y in pts]
out(pts)
