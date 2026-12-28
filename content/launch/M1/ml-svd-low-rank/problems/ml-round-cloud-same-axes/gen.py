import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def show(v):
    return "%g" % round(max(-100.0, min(100.0, v)), 2)


out = [str(t)]
for _ in range(t):
    big = kind in ("full", "short")
    p, e, k = (n, d, q) if big else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, q))
    if kind == "few":
        p, e = rng.randint(1, 3), rng.randint(min(3, d), d)
    r = max(1, e // 2) if kind != "loose" else e
    mix = [[rng.gauss(0, 1) for _ in range(e)] for _ in range(r)]
    size = [rng.choice([1, 4, 12]) for _ in range(e)]
    mid = [rng.randint(-40, 60) for _ in range(e)]
    rows = []
    for i in range(p + k):
        f = [rng.gauss(0, 1) for _ in range(r)]
        shift = 5 if i >= p else 0
        rows.append([mid[j] + shift + size[j] * (sum(f[l] * mix[l][j] for l in range(r)) / r ** 0.5 + 0.1 * rng.gauss(0, 1)) for j in range(e)])
    if kind == "still":
        for j in range(0, e, 2):
            for i in range(p):
                rows[i][j] = mid[j]
    if kind == "whole":
        rows = [[round(v / 5) for v in row] for row in rows]
    eps = rng.choice([0.1, 0.25, 1, 3, 20, 100]) if not big else 0.1
    out.append("%d %d %d %g" % (p, e, k, eps))
    out += [" ".join(show(v) for v in row) for row in rows]
print("\n".join(out))
