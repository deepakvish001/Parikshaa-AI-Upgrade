import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

n, k, kind = A[1], A[2], A[3]
k = min(k, n - 1)
L = 10**4
pts = []
if kind == "small":
    side = rng.choice([3, 6, 20])
    pts = [(rng.randint(-side, side), rng.randint(-side, side)) for _ in range(n)]
elif kind == "random":
    pts = [(rng.randint(-L, L), rng.randint(-L, L)) for _ in range(n)]
elif kind == "same":
    pts = [(rng.randint(-L, L), rng.randint(-L, L))] * n
elif kind == "line":
    step = rng.randint(1, max(1, 2 * L // n))
    pts = [(-L + i * step % (2 * L + 1), -L + i * step % (2 * L + 1)) for i in range(n)]
elif kind == "twins":
    r = 100 if n > 20 else 10
    pts = [(rng.randint(-r, r), rng.randint(-r, r)) for _ in range(n)]
    far = [(L, rng.randint(-5, 5)), (-L, rng.randint(-5, 5)), (0, L)]
    pos = 0
    for f in far:
        for _ in range(2):
            if pos < n:
                pts[pos] = f
                pos += 1
elif kind == "outliers":
    r = 1000 if n > 20 else 10
    pts = [(rng.randint(-r, r), rng.randint(-r, r)) for _ in range(n)]
    for i in range(min(rng.choice([k, k + 1]), n)):
        t = rng.random() * 6.283
        d = rng.randint(2 * r, min(L, 8 * r))
        pts[i] = (round(d * math.cos(t)), round(d * math.sin(t)))
elif kind == "ring":
    r = L if n > 20 else 50
    pts = [(round(r * math.cos(6.283185307 * i / n)), round(r * math.sin(6.283185307 * i / n))) for i in range(n)]
elif kind == "clusters":
    centres = [(rng.randint(-L, L), rng.randint(-L, L)) for _ in range(rng.randint(2, 4))]
    pts = [(max(-L, min(L, cx + rng.randint(-3, 3))), max(-L, min(L, cy + rng.randint(-3, 3)))) for cx, cy in (rng.choice(centres) for _ in range(n))]
else:
    pts = [(rng.choice([-L, L, 0]), rng.choice([-L, L, 0])) for _ in range(n)]
rng.shuffle(pts)
print(n, k)
for x, y in pts:
    print(x, y)
