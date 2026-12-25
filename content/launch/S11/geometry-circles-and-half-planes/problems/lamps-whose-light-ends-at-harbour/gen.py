import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
kind, n, q = A[1], A[2], A[3]
LIM = 100000


def clamp(v):
    return max(-LIM, min(LIM, int(round(v))))


def box(r, cx=0, cy=0):
    return (clamp(cx + rng.randint(-r, r)), clamp(cy + rng.randint(-r, r)))


def ring(cx, cy, r, angle):
    return (clamp(cx + r * math.cos(angle)), clamp(cy + r * math.sin(angle)))


span = 4 if n <= 6 else 12
if kind == "tiny":
    lamps = [box(span) for _ in range(n)]
elif kind == "side":
    lamps = [box(span, span + 3, rng.randint(-2, 2)) for _ in range(n)]
elif kind == "line":
    ax, ay, bx, by = rng.randint(-3, 3), rng.randint(-3, 3), rng.randint(-3, 3), rng.randint(-3, 3)
    lamps = [(ax + bx * t, ay + by * t) for t in (rng.randint(-4, 4) for _ in range(n))]
elif kind == "same":
    pool = [box(3), box(3)]
    lamps = [rng.choice(pool) for _ in range(n)]
elif kind == "zero":
    lamps = [(0, 0) if rng.random() < 0.2 else box(6, 5, 5) for _ in range(n)]
elif kind == "round":
    lamps = [ring(45, 10, 30, rng.uniform(0, 7)) for _ in range(n)]
elif kind == "off":
    lamps = [ring(60000, 25000, 39000, rng.uniform(0, 7)) for _ in range(n)]
elif kind == "swept":
    lamps = [ring(52000, -31000, 45000, 2 * math.pi * i / n) for i in range(n)]
elif kind == "shuffled":
    lamps = [ring(-41000, 58000, 41000, 2 * math.pi * i / n) for i in range(n)]
    rng.shuffle(lamps)
elif kind == "around":
    lamps = [ring(0, 0, 99000, rng.uniform(0, 7)) for _ in range(n)]
elif kind == "hug":
    lamps = [ring(99990, 0, 99989, math.pi + rng.uniform(-0.9, 0.9)) for _ in range(n)]
elif kind == "cloud":
    lamps = [box(30000, 60000, 60000) for _ in range(n)]
elif kind == "corners":
    lamps = [(rng.choice([-LIM, LIM, LIM - 1]), rng.choice([LIM, LIM - 1, 1])) for _ in range(n)]
elif kind == "wall":
    lamps = [(rng.randint(1, 2), rng.randint(-LIM, LIM)) for _ in range(n)]
elif kind == "slant":
    lamps = []
    for _ in range(n):
        t = rng.randint(-30000, 30000)
        lamps.append((3 * t + rng.randint(1, 3), 2 * t - rng.randint(1, 3)))
nights = []
for k in range(q):
    if n <= 100 or kind in ("tiny", "side") or k % 8 == 7:
        l = rng.randint(1, n)
        r = rng.randint(1, n)
        l, r = min(l, r), max(l, r)
    else:
        l = rng.randint(1, max(1, n // 50))
        r = n - rng.randint(0, n // 50)
        l, r = min(l, r), max(l, r)
    nights.append((l, r))
print(n, q)
for x, y in lamps:
    print(x, y)
for l, r in nights:
    print(l, r)
