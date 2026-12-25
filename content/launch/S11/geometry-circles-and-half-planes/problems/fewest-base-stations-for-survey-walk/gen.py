import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

n, R, kind = A[1], A[2], A[3]
pegs = []
if kind == "random":
    side = 500 if n > 50 else rng.choice([4, 8, 20])
    pegs = [(rng.randint(0, side), rng.randint(0, side)) for _ in range(n)]
elif kind == "walk":
    x, y = 250, 250
    step = max(1, R // 3)
    for _ in range(n):
        pegs.append((x, y))
        x = min(500, max(0, x + rng.randint(-step, step)))
        y = min(500, max(0, y + rng.randint(-step, step)))
elif kind == "same":
    pegs = [(rng.randint(0, 500), rng.randint(0, 500))] * n
elif kind == "line":
    pegs = [(k % 501, k % 501) for k in range(n)]
    if n <= 50:
        pegs = [(k * rng.choice([1, 2]), 3) for k in range(n)]
elif kind == "far":
    pegs = [((k % 2) * 500, rng.randint(0, 500)) for k in range(n)]
elif kind == "exact":
    base = rng.choice([(0, 0), (10, 10)])
    offs = [(0, 0), (2 * R, 0), (R, R), (R, 0), (0, R)]
    pegs = [(base[0] + dx, base[1] + dy) for dx, dy in (rng.choice(offs) for _ in range(n))]
    pegs = [(min(x, 500), min(y, 500)) for x, y in pegs]
elif kind == "cluster":
    while len(pegs) < n:
        cx, cy = rng.randint(20, 480), rng.randint(20, 480)
        for _ in range(rng.randint(1, max(2, n // 4))):
            pegs.append((cx + rng.randint(-10, 10), cy + rng.randint(-10, 10)))
    pegs = pegs[:n]
elif kind == "spiral":
    grid = [(x, y) for x in range(501) for y in range(501)]
    pick = rng.sample(grid, n)
    pegs = sorted(pick, key=lambda p: (p[0] - 250) ** 2 + (p[1] - 250) ** 2)
elif kind == "tail":
    pegs = [(rng.randint(240, 260), rng.randint(240, 260)) for _ in range(n // 2)]
    pegs += [((k % 2) * 500, (k % 2) * 500) for k in range(n - len(pegs))]
else:
    pegs = [(250 + round(200 * math.cos(k * 0.7)), 250 + round(200 * math.sin(k * 0.7))) for k in range(n)]
print(n, R)
for x, y in pegs:
    print(x, y)
