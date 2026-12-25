import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 10**6
cx, cy = 0, 0
pts = set()
if kind == "small":
    cx, cy = rng.randint(-2, 2), rng.randint(-2, 2)
    while len(pts) < n:
        pts.add((rng.randint(-4, 4), rng.randint(-4, 4)))
elif kind in ("full", "almost"):
    cx, cy = rng.randint(-3, 3), rng.randint(-3, 3)
    while len(pts) < n:
        a, b = rng.randint(-200, 200), rng.randint(-200, 200)
        for _ in range(4):
            a, b = -b, a
            if len(pts) < n:
                pts.add((cx + a, cy + b))
    if kind == "almost" and len(pts) > 1:
        pts.remove(rng.choice(sorted(pts)))
elif kind == "far":
    cx, cy = B, -B
    while len(pts) < n:
        pts.add((rng.randint(-B, B), rng.randint(-B, B)))
elif kind == "line":
    cx, cy = rng.randint(-5, 5), 0
    for i in range(n):
        pts.add((cx + i - n // 2, 0))
pts = sorted(pts)
rng.shuffle(pts)
print(len(pts), cx, cy)
for x, y in pts:
    print(x, y)
