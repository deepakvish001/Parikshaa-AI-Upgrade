import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("wide", "tall", "square")
    m, k = (n, d) if full else (rng.randint(1, n), rng.randint(2, d))
    if kind == "few":
        m = rng.randint(1, 3)
    lam = rng.choice([0.001, 0.01, 0.05, 0.1, 0.5, 1, 2.5])
    unit = [rng.choice([0.05, 1, 40, 2000]) if kind in ("units", "wide") else 1 for _ in range(k)]
    base = [rng.randint(-20000, 20000) if kind == "far" else rng.randint(-9, 9) for _ in range(k)]
    kinds = [rng.choice(["new", "chain", "chain", "sum", "flat", "copy"]) if kind == "odd" else rng.choice(["new", "chain", "chain", "sum"]) for _ in range(k)]
    out.append("%d %d %.4f" % (m, k, lam))
    for _ in range(m):
        row = []
        for j in range(k):
            v = rng.gauss(0, 1)
            if j and kinds[j] == "chain":
                v = 0.8 * row[-1] + 0.6 * v
            elif j and kinds[j] == "sum":
                v = row[-1] - row[max(0, j - 2)] + 0.4 * v
            elif j and kinds[j] == "copy":
                v = row[-1]
            elif kinds[j] == "flat":
                v = 0.0
            row.append(max(-9.0, min(9.0, v)))
        out.append(" ".join("%.3f" % (base[j] + unit[j] * v) for j, v in enumerate(row)))
print("\n".join(out))
