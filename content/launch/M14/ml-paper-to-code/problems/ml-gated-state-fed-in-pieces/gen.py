import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, D, E, N, K, L, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
out = [str(t)]


def table(rows, width, size, mid=0.0):
    for _ in range(rows):
        out.append(" ".join("%.3f" % max(-20, min(20, rng.gauss(mid, size))) for _ in range(width)))


for _ in range(t):
    if kind in ("full", "crumbs"):
        d, e, n, k, q, total = D, E, N, K, 2, L
    else:
        d, e, n, k, q, total = rng.randint(1, D), rng.randint(1, E), rng.randint(1, N), rng.randint(1, K), rng.randint(1, 3), rng.randint(1, L)
    if kind == "ones" or kind == "crumbs":
        top = 1 if kind == "ones" else 12
    else:
        top = max(1, total // rng.randint(1, 4))
    lengths, left = [], total
    while left:
        size = min(left, rng.randint(1, top) if kind != "full" else rng.randint(top // 2 + 1, top))
        if len(lengths) == 299:
            size = left
        lengths.append(size)
        left -= size
    out.append("%d %d %d %d %d %d" % (d, e, n, k, q, len(lengths)))
    out.append(" ".join(map(str, lengths)))
    thin = 1 / math.sqrt(e)
    table(d, 2 * e, 1 / math.sqrt(d) * 1.5)
    table(e, k, 0.7)
    table(1, e, 0.3)
    table(e, q + 2 * n, thin * (4 if kind == "wide" else 1.5))
    table(q, e, 3 if kind == "wide" else 1)
    table(1, e, 1, {"short": -5, "long": 3}.get(kind, -1))
    for _ in range(e):
        out.append(" ".join("%.3f" % min(5, math.log(j + 1) + rng.gauss(0, 0.2)) for j in range(n)))
    table(1, e, 1)
    table(e, d, thin * 2)
    table(total, d, 1)
print("\n".join(out))
