import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
n, R, shape, want = A[1], A[2], A[3], A[4]
half = []
for a in range(-R, R + 1):
    for b in range(0, R + 1):
        if (b > 0 or a > 0) and math.gcd(abs(a), b) == 1:
            half.append((a, b))
m = min(len(half), (n + 1) // 2 + (0 if shape == "sym" else n // 8 + 1))
m = max(m, 2)
if shape == "sym" and n % 2 == 1:
    m = (n + 1) // 2
half.sort(key=lambda v: (v[0] * v[0] + v[1] * v[1], v))
edge = rng.sample(half[:m + m // 10 + 2] if n > 100 else half, m)
edge.sort(key=lambda v: math.atan2(v[1], v[0]))
edge = edge + [(-a, -b) for a, b in edge]
pts = []
cx = cy = 0
for a, b in edge:
    pts.append((cx, cy))
    cx += a
    cy += b
n = min(n, len(pts))
keep = sorted(rng.sample(range(len(pts)), n))
pts = [pts[i] for i in keep]
mx = (max(p[0] for p in pts) + min(p[0] for p in pts)) // 2
my = (max(p[1] for p in pts) + min(p[1] for p in pts)) // 2
pts = [(p[0] - mx, p[1] - my) for p in pts]
if rng.random() < 0.5 or want == "huge":
    big = max(max(abs(p[0]), abs(p[1])) for p in pts)
    k = max(1, 10**6 // big) if want == "huge" or rng.random() < 0.3 else 1
    pts = [(p[0] * k, p[1] * k) for p in pts]
s = rng.randrange(n)
pts = pts[s:] + pts[:s]
ox, oy = pts[0]
pre = [0]
for t in range(1, n + 1):
    u, v = pts[t - 1], pts[t % n]
    pre.append(pre[-1] + (u[0] - ox) * (v[1] - oy) - (u[1] - oy) * (v[0] - ox))
total = pre[n]
def part(i, j):
    u, v = pts[i], pts[j]
    a = pre[j] - pre[i] + (v[0] - ox) * (u[1] - oy) - (v[1] - oy) * (u[0] - ox)
    return a if j > i else a + total
i, j = rng.sample(range(n), 2)
a = part(i, j)
if want == "exact":
    p, q = max(1, a), max(1, total - a)
elif want == "low":
    p, q = 1, 1
elif want == "half":
    p, q = total // 2, max(1, total // 5)
elif want == "none":
    p, q = total // 2 + 1, total // 2 + 1
elif want == "huge":
    p, q = max(1, total // 3), max(1, total // 7)
elif want == "beyond":
    p, q = 10**13, 1
else:
    p, q = rng.randint(1, max(1, total * 2 // 3)), rng.randint(1, max(1, total // 2))
print(n, min(p, 10**13), min(q, 10**13))
for u in pts:
    print(u[0], u[1])
