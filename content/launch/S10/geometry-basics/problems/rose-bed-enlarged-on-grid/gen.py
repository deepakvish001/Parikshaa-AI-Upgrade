import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, kind = A[1], A[2]
if kind == "unit":
    pts = [(0, 0), (1, 0), (0, 1)]
elif kind == "huge":
    c = 10**6
    pts = [(-c, -c), (c, -c), (c, c), (-c, c)]
else:
    k = max(2, n // 2)
    small = kind.startswith("small")
    step = 1 if small else max(1, 1900000 // k)
    x0 = -(k * step) // 2
    low, high = [], []
    for i in range(k):
        if small:
            b = rng.randint(-3, 1)
            t = rng.randint(b + 1, 3)
        else:
            b = rng.randint(-10**6, 10**6 - 1)
            t = rng.randint(b + 1, 10**6)
        low.append((x0 + i * step, b))
        high.append((x0 + i * step, t))
    pts = low + high[::-1]
if rng.random() < 0.5:
    pts.reverse()
s = rng.randrange(len(pts))
pts = pts[s:] + pts[:s]
twice = abs(sum(pts[i - 1][0] * pts[i][1] - pts[i - 1][1] * pts[i][0] for i in range(len(pts))))
edge = sum(math.gcd(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) for i in range(len(pts)))
def roses(k):
    return (twice * k * k - edge * k) // 2 + 1
if kind.startswith("small"):
    m = max(1, roses(rng.randint(1, 9)) + rng.randint(-1, 1))
elif kind == "max":
    m = 10**18 - rng.randint(0, 3)
else:
    lo, hi = 1, 3 * 10**9
    while lo < hi:
        mid = (lo + hi) // 2
        if roses(mid) >= 10**18 - 10**15:
            hi = mid
        else:
            lo = mid + 1
    m = max(1, min(10**18, roses(lo - rng.randint(0, 5)) + rng.randint(0, 1)))
print(len(pts), m)
for a, b in pts:
    print(a, b)
