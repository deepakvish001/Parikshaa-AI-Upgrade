import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    if kind == "small":
        size, trips, side = rng.randint(3, n), rng.randint(1, m), rng.choice([3, 6, 12])
        ox, oy = rng.randint(-20, 20), rng.randint(-20, 20)
        pts = [(ox + rng.randint(0, side), oy + rng.randint(0, side)) for _ in range(size)]
        slack, widest = rng.choice([0.137, 0.413, 1.271]), rng.choice([3.7391, 9.1337, 40.7713])
        good = list(range(size))
    else:
        size, trips = n, m
        far = 990000 if kind == "far" else 3000
        r = rng.randint(200, 4000)
        ox, oy = rng.choice([-1, 1]) * rng.randint(far // 2, far), rng.choice([-1, 1]) * rng.randint(far // 2, far)
        noise = rng.choice([1.5, 4])
        slack, widest = noise * 2 + 0.1337, 4900.7713
        start, arc = rng.random() * 6.28, rng.choice([2.2, 6.28])
        pts, good = [], []
        for i in range(size):
            if rng.random() < 0.4 or i < 3:
                a, d = start + rng.random() * arc, r + rng.gauss(0, noise)
                pts.append((ox + d * math.cos(a), oy + d * math.sin(a)))
                good.append(i)
            else:
                pts.append((ox + rng.uniform(-1.6, 1.6) * r, oy + rng.uniform(-1.6, 1.6) * r))
        pts = [(max(-1000000, min(1000000, round(x))), max(-1000000, min(1000000, round(y)))) for x, y in pts]
    rows = []
    for i in range(trips):
        if kind != "small" and rng.random() < 0.15 and len(good) > 2:
            rows.append(rng.sample(good, 3))
        else:
            rows.append(rng.sample(range(size), 3))
    out.append("%d %d %.4f %.4f" % (size, trips, slack, widest))
    out += ["%d %d" % p for p in pts] + ["%d %d %d" % tuple(w) for w in rows]
print("\n".join(out))
