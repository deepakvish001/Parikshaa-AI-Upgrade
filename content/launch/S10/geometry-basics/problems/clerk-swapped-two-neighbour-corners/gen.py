import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, kind = A[1], A[2]
def swap(p, k):
    j = (k + 1) % len(p)
    p[k], p[j] = p[j], p[k]
def mono(k, small):
    step = 1 if small else 1900000 // k
    x0 = -(k * step) // 2
    low, high = [], []
    for i in range(k):
        if small:
            b = rng.randint(-2, 1)
            t = rng.randint(b + 1, 2)
        else:
            b = rng.randint(-1000, 0)
            t = rng.randint(1, 1000)
        low.append((x0 + i * step, b))
        high.append((x0 + i * step, t))
    return low + high[::-1]
if kind == "random":
    c = rng.choice([2, 3, 6])
    cells = [(a, b) for a in range(-c, c + 1) for b in range(-c, c + 1)]
    pts = rng.sample(cells, min(n, len(cells)))
elif kind == "line":
    pts = [(i, 0) for i in range(n - 2)] + [(n - 3, 5), (0, 5)]
    if rng.random() < 0.8:
        swap(pts, rng.randrange(len(pts)))
else:
    base = kind.split("-")[0]
    pts = mono(max(2, n // 2), base == "small")
    if rng.random() < 0.5:
        pts.reverse()
    m = len(pts)
    mode = kind.split("-")[1]
    if mode == "one":
        swap(pts, rng.randrange(m))
    elif mode == "late":
        swap(pts, m - 2 - rng.randrange(6))
    elif mode == "wrap":
        s = rng.randrange(m)
        pts = pts[s:] + pts[:s]
        swap(pts, m - 1)
    elif mode == "two":
        swap(pts, rng.randrange(m // 2 - 1))
        swap(pts, rng.randrange(m // 2, m - 1))
    elif mode == "far":
        i, j = rng.sample(range(m), 2)
        pts[i], pts[j] = pts[j], pts[i]
    if mode in ("one", "two", "none", "far"):
        s = rng.randrange(m)
        pts = pts[s:] + pts[:s]
print(len(pts))
for a, b in pts:
    print(a, b)
