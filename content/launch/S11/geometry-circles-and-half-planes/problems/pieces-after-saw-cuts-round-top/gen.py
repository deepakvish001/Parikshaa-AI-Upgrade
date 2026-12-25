import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, radius, kind = A[1], A[2], A[3]
rim = [(x, y) for x in range(-radius, radius + 1) for y in range(-radius, radius + 1) if x * x + y * y == radius * radius and abs(x) <= 100 and abs(y) <= 100]
small = min(100, radius + 2)
def point(k):
    return (rng.randint(-k, k), rng.randint(-k, k))
def pair(k):
    while True:
        p, q = point(k), point(k)
        if p != q:
            return p + q
hubs = [point(max(1, min(50, radius // 2))) for _ in range(3)]
def through():
    while True:
        hx, hy = rng.choice(hubs)
        dx, dy = point(40 if small > 20 else 3)
        if (dx, dy) != (0, 0):
            return (hx, hy, hx + dx, hy + dy)
cuts = []
for i in range(n):
    if kind == "random":
        cut = pair(small)
    elif kind == "hubs":
        cut = through()
    elif kind == "parallel":
        dx, dy = rng.choice([(1, 0), (0, 1), (1, 1)])
        px, py = point(min(60, small))
        cut = (px, py, px + dx, py + dy)
    elif kind == "dup":
        cut = rng.choice(cuts) if cuts and rng.random() < 0.6 else pair(small)
        if rng.random() < 0.5:
            cut = cut[2:] + cut[:2]
    elif kind == "rim":
        if len(rim) > 1 and rng.random() < 0.8:
            p, q = rng.sample(rim, 2)
            cut = p + q
        else:
            cut = pair(small)
    elif kind == "tangent":
        t = rng.choice([-radius, radius, -radius + 1, radius - 1, radius + 1])
        t = max(-100, min(100, t))
        cut = rng.choice([(t, 0, t, 1), (0, t, 1, t), pair(small)])
    else:
        cut = pair(100)
    cuts.append(cut)
print(n, radius)
for c in cuts:
    print(*c)
