import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, d, m, kind = A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def row(size, spread):
    return " ".join("%.4f" % rng.gauss(0, spread) for _ in range(size))


for _ in range(t):
    if kind == "full":
        N, D, M = n, d, m
    else:
        N, D, M = rng.randint(1, n), rng.randint(1, d), rng.randint(1, m)
    rank = D
    if kind in ("flat", "full"):
        rank = max(0, D - rng.randint(1, 3))
    F = [[rng.randint(-15, 15) / 10 for _ in range(rank)] for _ in range(D)]
    S = [[sum(a * b for a, b in zip(p, q)) for q in F] for p in F]
    if kind == "round":
        side = rng.randint(1, 9) / 2
        S = [[side if i == j else 0 for j in range(D)] for i in range(D)]
    eps = rng.choice([0.05, 0.2, 0.5]) if kind != "full" else 0.05
    top = 80 if kind in ("far", "full") else 6
    levels = sorted({round(eps + 0.02 + (top - eps - 0.02) * rng.random() ** 3, 4) for _ in range(M)}, reverse=True)
    M = len(levels)
    out += ["%d %d %d %.4f %.4f" % (N, D, M, eps, rng.randint(5, 30) / 10), " ".join("%.4f" % v for v in levels)]
    mu = [rng.gauss(0, 3) for _ in range(D)]
    out.append(" ".join("%.4f" % v for v in mu))
    out += [" ".join("%.4f" % v for v in r) for r in S]
    wide = (levels[0] ** 2 + 2) ** 0.5 / 2
    out += [" ".join("%.4f" % max(-300, min(300, v + rng.gauss(0, wide))) for v in mu) for _ in range(N)]
    out += [row(D, 0.4) for _ in range(D)]
    out.append(row(D, 0.4))
    out += [row(D, 1) for _ in range((M - 1) * N)]
print("\n".join(out))
