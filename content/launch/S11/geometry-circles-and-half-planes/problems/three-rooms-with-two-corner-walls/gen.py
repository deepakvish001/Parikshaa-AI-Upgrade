import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

n, kind = A[1], A[2]


def hull(points):
    points = sorted(set(points))

    def half(seq):
        out = []
        for p in seq:
            while len(out) > 1 and (out[-1][0] - out[-2][0]) * (p[1] - out[-2][1]) - (out[-1][1] - out[-2][1]) * (p[0] - out[-2][0]) <= 0:
                out.pop()
            out.append(p)
        return out[:-1]

    return half(points) + half(points[::-1])


def oval(a, b, angles):
    return hull([(round(a * math.cos(t)), round(b * math.sin(t))) for t in angles])


while True:
    if kind == "small":
        pts = hull([(rng.randint(-9, 9), rng.randint(-9, 9)) for _ in range(3 * n)])[:n]
        pts = hull(pts)
    elif kind == "oval":
        a, b = rng.randint(10**5, 10**7), rng.randint(10**5, 10**7)
        pts = oval(a, b, [rng.random() * 6.283185307 for _ in range(n)])
    elif kind == "round":
        pts = oval(10**7, 10**7, [6.283185307 * k / n for k in range(n)])
    elif kind == "regular":
        r = rng.choice([3, 5, 100])
        pts = oval(10 * r, 10 * r, [6.283185307 * k / n for k in range(n)])
    elif kind == "lopsided":
        ts = [rng.random() * 0.3 for _ in range(n - 3)] + [2.0, 3.5, 5.0]
        pts = oval(10**7 if n > 50 else 1000, 10**7 if n > 50 else 1000, ts)
    elif kind == "spikes":
        big = 10**7 if n > 50 else 500
        ts = [rng.choice([0.0, 2.1, 4.2]) + rng.random() * 0.15 for _ in range(n)]
        pts = oval(big, big, ts)
    else:
        big = 10**7
        ts = [rng.random() * 3.14 for _ in range(n - 2)] + [3.3, 6.1]
        pts = oval(big, 1000, ts)
    if len(pts) >= 5:
        break

start = rng.randrange(len(pts))
pts = pts[start:] + pts[:start]
print(len(pts))
for x, y in pts:
    print(x, y)
