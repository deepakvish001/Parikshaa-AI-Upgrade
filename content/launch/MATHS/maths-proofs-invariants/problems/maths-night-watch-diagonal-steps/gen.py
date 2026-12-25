import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, top = A[1], A[2], A[3]
print(n)
step = max(1, top // n)
rows = []
t = x = y = 0
bad = rng.randrange(n)
if kind == "late":
    bad = n - 1
if kind == "early":
    bad = 0
for i in range(n):
    d = rng.randint(1, step)
    nt, nx, ny = t + d, x + d - 2 * rng.randint(0, d), y + d - 2 * rng.randint(0, d)
    if kind == "far":
        d = step
        nt, nx, ny = t + d, x + rng.choice((-d, d)), y + rng.choice((-d, d))
    rx, ry = nx, ny
    if i == bad:
        if kind == "one":
            if rng.random() < 0.5:
                rx += rng.choice((-1, 1))
            else:
                ry += rng.choice((-1, 1))
        elif kind in ("both", "late", "early"):
            rx += rng.choice((-1, 1))
            ry += rng.choice((-1, 1))
        elif kind == "jump":
            rx = x + rng.choice((-1, 1)) * (d + 2)
    rows.append((nt, rx, ry))
    t, x, y = nt, nx, ny
if kind == "random":
    for i in range(n):
        if rng.random() < 0.3:
            a, b, c = rows[i]
            rows[i] = (a, b + rng.randint(-2, 2), c + rng.randint(-2, 2))
for a, b, c in rows:
    print(a, max(-10**9, min(10**9, b)), max(-10**9, min(10**9, c)))
