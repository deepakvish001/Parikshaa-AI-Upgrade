import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
kind, n, m = A[1], A[2], A[3]


def hull(points):
    points = sorted(set(points))

    def chain(seq):
        out = []
        for p in seq:
            while len(out) > 1 and (out[-1][0] - out[-2][0]) * (p[1] - out[-2][1]) - (out[-1][1] - out[-2][1]) * (p[0] - out[-2][0]) <= 0:
                out.pop()
            out.append(p)
        return out[:-1]

    return chain(points) + chain(points[::-1])


def big(size):
    k = (size + 1) // 2
    lim = int((k * 1.25) ** 0.5) + 4
    vecs = [(x, y) for x in range(-lim, lim + 1) for y in range(0, lim + 1) if (y > 0 or x > 0) and math.gcd(x, y) == 1]
    vecs.sort(key=lambda v: v[0] * v[0] + v[1] * v[1])
    vecs = vecs[:k + k // 8]
    rng.shuffle(vecs)
    vecs = vecs[:k]
    vecs.sort(key=lambda v: math.atan2(v[1], v[0]))
    edges = vecs + [(-x, -y) for x, y in vecs]
    sx = sum(v[0] for v in vecs)
    sy = sum(v[1] for v in vecs)
    x, y = -(sx // 2), -(sy // 2)
    out = []
    for dx, dy in edges:
        out.append((x, y))
        x += dx
        y += dy
    if size % 2:
        del out[rng.randrange(len(out))]
    return out


if n <= 40:
    island = []
    span = 4 if n <= 8 else 30
    while len(island) < 3:
        island = hull([(rng.randint(-span, span), rng.randint(-span, span)) for _ in range(n)])
else:
    island = big(n)
n = len(island)
shift = rng.randrange(n)
island = island[shift:] + island[:shift]
span = max(max(abs(x), abs(y)) for x, y in island)


def sea(i, p):
    ax, ay = island[i]
    bx, by = island[(i + 1) % n]
    return (bx - ax) * (p[1] - ay) - (by - ay) * (p[0] - ax) < 0


def near(i, height):
    ax, ay = island[i]
    bx, by = island[(i + 1) % n]
    ex, ey = bx - ax, by - ay
    length = math.hypot(ex, ey)
    return (round((ax + bx) / 2 + ey / length * height), round((ay + by) / 2 - ex / length * height))


def scaled(factor):
    x, y = island[rng.randrange(n)]
    return (round(x * factor), round(y * factor))


def on_line():
    i = rng.randrange(n)
    ax, ay = island[i]
    bx, by = island[(i + 1) % n]
    t = rng.choice([-3, -2, -1, 2, 3, 4])
    p = (ax + t * (bx - ax), ay + t * (by - ay))
    return p if max(abs(p[0]), abs(p[1])) <= 10**6 else (ax, ay)


def anywhere(r):
    return (rng.randint(-r, r), rng.randint(-r, r))


boats = []
if kind == "rand":
    boats = [anywhere(2 * span) for _ in range(m)]
elif kind == "lines":
    boats = [on_line() if rng.random() < 0.7 else anywhere(2 * span) for _ in range(m)]
elif kind == "inside":
    boats = [anywhere(max(1, span // 2)) for _ in range(m)]
elif kind == "near":
    order = list(range(n))
    rng.shuffle(order)
    boats = [near(order[j % n], rng.uniform(1.5, 1 + span / 3)) for j in range(m)]
elif kind == "far":
    boats = [anywhere(min(10**6, 40 * span)) for _ in range(m)]
elif kind == "low":
    boats = [near(j % n if m >= n else rng.randrange(n), rng.uniform(2, 6)) for j in range(m)]
elif kind == "arcs":
    boats = [scaled(1 + rng.uniform(0.00002, 0.004)) for _ in range(m)]
elif kind == "wide":
    boats = [scaled(1 + rng.uniform(0.05, 0.9)) for _ in range(m)]
elif kind == "mixed":
    boats = [scaled(1 + rng.choice([0.00003, 0.0002, 0.002, 0.02]) * rng.random()) for _ in range(m)]
elif kind == "gap":
    dark = rng.randrange(n)
    while len(boats) < m:
        p = near(rng.randrange(n), rng.uniform(2, 40)) if n > 40 else anywhere(2 * span)
        if not sea(dark, p):
            boats.append(p)
rng.shuffle(boats)
boats = [(max(-10**6, min(10**6, x)), max(-10**6, min(10**6, y))) for x, y in boats]
print(n, len(boats))
for p in island + boats:
    print(p[0], p[1])
