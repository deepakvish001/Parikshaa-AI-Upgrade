import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, shape, size = A[1], A[2], A[3], A[4]


def hull(points):
    points = sorted(set(points))

    def half(seq):
        out = []
        for p in seq:
            while len(out) >= 2 and (out[-1][0] - out[-2][0]) * (p[1] - out[-2][1]) - (out[-1][1] - out[-2][1]) * (p[0] - out[-2][0]) <= 0:
                out.pop()
            out.append(p)
        return out[:-1]

    return half(points) + half(points[::-1])


def gcd_of(a, b):
    while b:
        a, b = b, a % b
    return a


if shape == "blob":
    poly = []
    while len(poly) < 3:
        poly = hull([(rng.randint(-size, size), rng.randint(-size, size)) for _ in range(n)])
elif shape == "square":
    poly = [(-size, -size), (size, -size), (size, size), (-size, size)]
elif shape == "bow":
    xs = sorted(rng.sample(range(-3162, 3163), min(n, 6325)))
    poly = [(v, v * v - size) for v in xs]
else:  # round, skew or flat
    quarter = n // 4 + 2
    reach = int((quarter / 0.45) ** 0.5) + 3
    found = [(a * a + b * b, a, b) for a in range(1, reach + 1) for b in range(0, reach + 1) if gcd_of(a, b) == 1]
    found.sort()
    base = [(a, b) for _, a, b in found[:quarter]]
    base.sort(key=lambda v: v[1] / (v[0] + v[1]))
    edges_ = []
    for turn in range(4):
        for a, b in base:
            if turn == 0:
                edges_.append((a, b))
            elif turn == 1:
                edges_.append((-b, a))
            elif turn == 2:
                edges_.append((-a, -b))
            else:
                edges_.append((b, -a))
    poly = []
    px, py = 0, 0
    for a, b in edges_:
        poly.append((px, py))
        px += a
        py += b
    cx = (min(p[0] for p in poly) + max(p[0] for p in poly)) // 2
    cy = (min(p[1] for p in poly) + max(p[1] for p in poly)) // 2
    poly = [(a - cx, b - cy) for a, b in poly]
    if shape == "skew":
        poly = [(a + 3 * b, b) for a, b in poly]
    elif shape == "flat":
        poly = [(a * 9, b) for a, b in poly]
    scale = max(1, min(size, 10**7 // max(max(abs(a), abs(b)) for a, b in poly)))
    poly = [(a * scale, b * scale) for a, b in poly]
    if n < len(poly):
        keep = sorted(rng.sample(range(len(poly)), n))
        poly = [poly[i] for i in keep]
shift = rng.randrange(len(poly))
poly = poly[shift:] + poly[:shift]
m = len(poly)


def twice(points):
    return sum(points[i - 1][0] * points[i][1] - points[i][0] * points[i - 1][1] for i in range(len(points)))


total = twice(poly)
if kind == "one":
    k = 1
elif kind == "half":
    k = total // 2
elif kind == "over":
    k = total // 2 + 1
elif kind in ("exact", "above", "short"):
    i = rng.randrange(m)
    step = max(2, m // 2 - (rng.randint(0, 1) if m > 3 else 0)) if rng.random() < 0.5 else rng.randint(2, max(2, m - 2))
    part = twice([poly[(i + t) % m] for t in range(step + 1)])
    k = min(part, total - part)
    k += {"exact": 0, "above": 1, "short": -1}[kind]
elif kind == "quarter":
    k = total // 4
elif kind == "tiny":
    k = total // 1000
elif kind == "huge":
    k = 10**15
else:
    k = rng.randint(1, max(1, total // 2))
print(m, max(1, min(10**15, k)))
for a, b in poly:
    print(a, b)
