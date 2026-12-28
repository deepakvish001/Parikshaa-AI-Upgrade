import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]


def table(r, width, lim, b):
    rows = []
    for _ in range(r):
        while True:
            if kind == "flat" and rng.random() < 0.4:
                row = [rng.randint(-lim, lim)] * width
            else:
                size = rng.choice([lim, max(1, lim // 20)])
                row = [rng.randint(-size, size) for _ in range(width)]
            lo, span, top = min(row), max(row) - min(row), 2 ** b - 1
            if span == 0 or all((2 * (x - lo) * top) % span or (2 * (x - lo) * top // span) % 2 == 0 for x in row):
                break
        rows.append(" ".join("%.2f" % (x / 100) for x in row))
    return rows


out = [str(t)]
for _ in range(t):
    r = n if kind == "full" else rng.randint(1, n)
    d, m = (16, 4) if kind == "full" else (rng.randint(1, 6), rng.randint(1, 5))
    b = A[4] if len(A) > 4 else rng.randint(1, 8)
    top = 10000 if kind == "big" else 200
    out.append("%d %d %d %d" % (r, d, m, b))
    out += [" ".join("%.2f" % rng.uniform(-top / 100, top / 100) for _ in range(d)) for _ in range(r)]
    out += table(r, d, top, b) + table(r, m, 10000, b)
print("\n".join(out))
