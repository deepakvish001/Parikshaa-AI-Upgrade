import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, size, kind = A[1], A[2], A[3]
if kind == "rect":
    w, h = rng.randint(1, size), rng.randint(1, size)
    ox, oy = rng.randint(-size, 0), rng.randint(-size, 0)
    pts = [(ox, oy), (ox + w, oy), (ox + w, oy + h), (ox, oy + h)]
elif kind == "big":
    a = size - rng.randint(0, 5)
    pts = [(-a, -a), (a, -a + rng.choice([0, 0, 1]) * 0), (a, a), (-a, a)]
elif kind == "diamond":
    r = rng.randint(1, size)
    cx = rng.randint(0, 1)
    pts = [(cx - r, 0), (cx, -r), (cx + r, 0), (cx, r)]
elif kind == "comb":
    k = n // 4
    H = size - rng.randint(0, 3)
    pts = [(0, -H)]
    for i in range(k):
        pts += [(2 * i, H), (2 * i + 1, H)]
        if i < k - 1:
            pts += [(2 * i + 1, -H + 1), (2 * i + 2, -H + 1)]
    pts.append((2 * k - 1, -H))
else:
    s = rng.choice([1, 2, 3, 5]) if kind == "scaled" else 1
    half = max(n, size // s)
    H = max(1, size // s)
    xs = sorted(rng.sample(range(-half, half + 1), n))
    top, bottom = [], []
    for x in xs[1:-1]:
        if rng.random() < 0.5:
            top.append((x, rng.randint(1, H)))
        else:
            bottom.append((x, -rng.randint(1, H)))
    pts = [(xs[0], 0)] + top + [(xs[-1], 0)] + bottom[::-1]
    ox = rng.randint(0, 1)
    pts = [(x * s + ox, y * s) for x, y in pts]
if rng.random() < 0.5:
    pts.reverse()
cut = rng.randrange(len(pts))
pts = pts[cut:] + pts[:cut]
print(len(pts))
for x, y in pts:
    print(x, y)
