import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]


def far_from(rows, tol):
    for i in range(len(rows)):
        for j in range(i):
            a, b = rows[i], rows[j]
            size = math.sqrt(sum(x * x for x in a) * sum(x * x for x in b))
            if size and abs(abs(sum(x * y for x, y in zip(a, b))) / size - tol) < 1e-6:
                return False
    return True


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "units")
    m, w = (n, d) if full else (rng.randint(1, n), rng.randint(1, d))
    tol = "0.000001" if full else rng.choice(["0.1", "0.05", "0.01", "0.00001"])
    while True:
        rows = []
        for _ in range(m):
            row = [rng.randint(-4, 4) if rng.random() < (0.25 if full else 0.6) else 0 for _ in range(w)]
            if kind == "near" and w > 1:
                row = [30 * v for v in row]
                row[rng.randrange(w)] += rng.choice([-2, -1, 1, 2])
            if kind == "silent" and rng.random() < 0.4:
                row = [0] * w
            rows.append(row)
        if full or far_from(rows, float(tol)):
            break
    out.append("%d %d %s" % (m, w, tol))
    for row in rows:
        power = rng.randint(-8, 7) if kind in ("units", "scaled", "silent") else 0
        out.append(" ".join("0" if v == 0 else "%de%d" % (v, power) if power else str(v) for v in row))
print("\n".join(out))
