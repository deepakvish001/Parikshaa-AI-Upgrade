import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def row(d, top):
    return [rng.randint(-top, top) for _ in range(d)]


for case in range(t):
    m, k = (n, d) if kind == "full" else (rng.randint(1, n), rng.randint(1, d))
    top = 100000 if kind in ("full", "wide", "short") else rng.choice([500, 2000])
    start, way = row(k, top), row(k, top)
    nails = [row(k, top) for _ in range(m)]
    if kind == "ints":
        start, way = [100 * v for v in row(k, 4)], [100 * v for v in row(k, 3)]
        nails = [[100 * v for v in row(k, 6)] for _ in range(m)]
    if kind == "short":
        way = row(k, 9)
    if kind == "zero" and case % 2 == 0:
        way = [0] * k
    if kind == "on":
        start, way = row(k, 9000), row(k, 900)
        nails = [[s + g * w for s, w in zip(start, way)] for g in (rng.randint(-90, 90) for _ in range(m))]
    out.append("%d %d" % (m, k))
    out += [" ".join("%.2f" % (v / 100) for v in r) for r in [start, way] + nails]
print("\n".join(out))
