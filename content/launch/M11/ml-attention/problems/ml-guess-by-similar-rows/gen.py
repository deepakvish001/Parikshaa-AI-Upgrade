import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, m, classes, d, slips = A[0], A[1], A[2], A[3], A[4], A[5]
UNIT = {2: (1.0, 1000.0, 5.0, 2000.0), 3: (50.0, 1.0, 160.0, 7.0), 4: (2.0, 3000.0, 4.0, 5000.0)}
a, b, p, q = UNIT[classes]


def kind(u, v):
    if classes == 2:
        return 1 if u * u + v * v < 0.5 else 0
    if classes == 3:
        return min(2, int((math.atan2(v, u) + math.pi) / (2 * math.pi / 3)))
    return 2 * (u > 0) + (v > 0)


import math
out = ["%d %d %d %d" % (n, d, classes, m)]
for i in range(n + m):
    u, v = rng.uniform(-1, 1), rng.uniform(-1, 1)
    row = ["%.4f" % (p + a * u), "%.4f" % (q + b * v)] + ["37.5000"] * (d - 2)
    if i < n:
        y = kind(u, v)
        if rng.random() * 100 < slips:
            y = (y + rng.randint(1, classes - 1)) % classes
        row.append(str(y))
    out.append(" ".join(row))
print("\n".join(out))
