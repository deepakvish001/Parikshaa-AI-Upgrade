import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m, c = (n, d) if kind == "full" else (rng.randint(1, n), rng.randint(1, d))
    lo = 0 if kind == "positive" else -3
    span = min(3.0, 9.0 / (3 * c)) if kind != "full" else min(3.0, 6.0 / (c ** 0.5) / 3)
    x = [round(rng.uniform(-span, span), 4) for _ in range(c)]
    rows = []
    for _ in range(m):
        row = [round(rng.uniform(-3, 3), 4) for _ in range(c)]
        if kind == "whole":
            row = [float(rng.randint(-2, 2)) for _ in range(c)]
        while abs(sum(a * b for a, b in zip(row, x))) > 9.99:
            row = [round(a / 2, 4) for a in row]
        rows.append(row)
    w = [round(rng.uniform(lo, 3), 4) for _ in range(m)]
    if kind == "whole":
        w = [float(rng.randint(-2, 2)) for _ in range(m)]
    out += ["%d %d" % (m, c), " ".join("%g" % v for v in w), " ".join("%g" % v for v in x)]
    out += [" ".join("%g" % v for v in row) for row in rows]
print("\n".join(out))
