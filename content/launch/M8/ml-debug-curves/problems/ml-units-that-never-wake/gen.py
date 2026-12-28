import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, rows, kind = A[0], A[1], A[2], A[3]


def quarter(top):
    return rng.randint(-top * 4, top * 4) / 4


out = [str(t)]
for _ in range(t):
    big = kind in ("full", "ones_full")
    k = 4 if big else rng.randint(1, 3)
    d = 8 if big else rng.randint(1, 4)
    sizes = [32 if big else rng.randint(1, 7) for _ in range(k)]
    total = rows if big else rng.randint(1, rows)
    parts = []
    left = total
    while left:
        m = min(left, 1 if kind in ("ones", "ones_full") else (left if kind == "whole" else rng.randint(1, max(1, 250 if big else 4))))
        parts.append(m)
        left -= m
    out.append("%d %d %d" % (k, d, len(parts)))
    out.append(" ".join(map(str, sizes)))
    wide = d
    for i, q in enumerate(sizes):
        W = [[quarter(1 if i else 4) for _ in range(q)] for _ in range(wide)]
        b = [quarter(4) for _ in range(q)]
        for u in range(q):
            if rng.random() < 0.3:
                b[u] = -rng.randint(20, 60)
                if i:
                    for j in range(wide):
                        W[j][u] = -abs(W[j][u])
            elif rng.random() < 0.3:
                b[u] = -rng.randint(2, 16)
        for row in W:
            out.append(" ".join("%.2f" % v for v in row))
        out.append(" ".join("%.2f" % v for v in b))
        wide = q
    for m in parts:
        out.append(str(m))
        for _ in range(m):
            out.append(" ".join("%.3f" % (rng.randint(-64, 64) / 8) for _ in range(d)))
print("\n".join(out))
