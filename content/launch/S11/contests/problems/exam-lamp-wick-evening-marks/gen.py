import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
V = A[3]
R = A[4]
W = A[5]
rows = []
for i in range(n):
    t, w = rng.randint(0, V), rng.randint(1, W)
    lo, hi = sorted((rng.randint(-R, R), rng.randint(-R, R)))
    if kind == "fixed":
        hi = lo
    elif kind == "rising":
        lo, hi = rng.randint(1, R), R
    elif kind == "falling":
        lo, hi = -R, rng.randint(-R, -1)
    elif kind == "calm":
        lo, hi = -rng.randint(0, 1), rng.randint(0, 1)
    elif kind == "stuck":
        lo, hi = 0, 0
    elif kind == "steps":
        t, lo, hi = (V if (i // 7) % 2 else 0), -1, 1
    elif kind == "heavy":
        w = W if i % 25 == 24 else 1
        t = V - i % V if w == 1 else 0
        lo, hi = 0, 1
    elif kind == "free":
        lo, hi = -R, R
    elif kind == "up":
        t, lo, hi = max(0, V - i * R), 0, R
    elif kind == "far":
        t, w, lo, hi = (0 if i < n // 2 else V), W, R, R
    rows.append((t, w, lo, hi))
print(n)
print(rows[0][0], rows[0][1])
for r in rows[1:]:
    print(*r)
