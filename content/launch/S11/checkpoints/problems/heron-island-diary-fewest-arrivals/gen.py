import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, top = A[1], A[2], A[3]
x = rng.randint(0, max(1, top // 3))
y = rng.randint(0, max(1, top // 3))
rows = []
if kind == "random":
    for _ in range(n):
        a, b = sorted([rng.randint(0, top), rng.randint(0, top)])
        rows.append((a, b))
elif kind in ("walk", "exact", "stuck", "impossible", "late"):
    if kind == "stuck":
        x = 0
    v = rng.randint(0, top)
    for i in range(n):
        v = min(top, max(0, v + rng.randint(-y, x)))
        w = 0 if kind == "exact" and rng.random() < 0.6 else rng.randint(0, max(1, top // 2))
        rows.append((max(0, v - rng.randint(0, w)), min(top, v + rng.randint(0, w))))
    if kind == "impossible" and n > 1:
        i = rng.randrange(1, n)
        x = min(x, top // 4)
        rows[i - 1] = (0, 0)
        rows[i] = (top, top)
    if kind == "late":
        rows = [(0, top)] * (n - 1) + [(top, top)]
        x = max(1, top // max(1, n // 2))
elif kind == "saw":
    x = y = top
    rows = [(top, top) if i % 2 else (0, 0) for i in range(n)]
elif kind == "drop":
    x, y = top, max(1, top // max(1, n - 1) + 1)
    rows = [(0, top)] * (n - 1) + [(0, 0)]
elif kind == "nofall":
    y = 0
    x = top
    vals = sorted(rng.randint(0, top) for _ in range(n))
    rows = [(0, v) if i % 2 else (v, top) for i, v in enumerate(vals)]
elif kind == "wide":
    x, y = 1, 1
    rows = [(0, top)] * n
    rows[n // 2] = (top, top)
    rows[-1] = (0, 0)
    x = y = max(1, 2 * top // max(1, n) + 1)
print(n, x, y)
for a, b in rows:
    print(a, b)
