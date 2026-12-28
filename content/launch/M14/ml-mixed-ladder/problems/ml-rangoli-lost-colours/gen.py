import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for i in range(t):
    rings = kind == "rings" or (kind in ("mix", "far") and i % 2 == 0)
    size = rng.randint(min(70, n), n) if rings else rng.randint(min(110, n), n)
    span = 90000 if kind == "far" else 40
    px, py = round(rng.uniform(-span, span), 3), round(rng.uniform(-span, span), 3)
    big = rng.choice([4, 10, 60])
    c = rng.randint(2, 4)
    if rings:
        k = rng.randint(4, 5)
        cuts = [math.sqrt((j + rng.uniform(-0.15, 0.15)) / k) for j in range(1, k)]
    else:
        k = c * rng.choice([x for x in range(2, 7) if 8 <= x * c <= 12])
        shift = rng.random()
    rows = []
    for j in range(size + m):
        r, a = math.sqrt(rng.random()), rng.random()
        z = sum(1 for q in cuts if r > q) if rings else int(((a + shift) % 1.0) * k)
        x, y = px + big * r * math.cos(2 * math.pi * a), py + big * r * math.sin(2 * math.pi * a)
        rows.append("%.3f %.3f" % (x, y) + (" %d" % (z % c) if j < size else ""))
    out.append("%d %d %.3f %.3f" % (size, m, px, py))
    out += rows
print("\n".join(out))
