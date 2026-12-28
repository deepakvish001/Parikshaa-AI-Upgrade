import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "tiny", "huge")
    m, k = (n, d) if big else (rng.randint(1, n), rng.randint(1, d))
    scale = {"tiny": 1e-6, "huge": 1e5}.get(kind, rng.choice([0.2, 1.0, 9.0]))
    B = [[rng.gauss(0, 1) for _ in range(k)] for _ in range(k)]
    if kind == "line":
        u = [rng.choice([-1, 1]) for _ in range(k)]
        S = [[scale * (u[i] * u[j] * 0.95 + (0.05 if i == j else 0)) for j in range(k)] for i in range(k)]
    else:
        S = [[scale * (sum(p * q for p, q in zip(B[i], B[j])) / k + (0.4 if i == j else 0)) for j in range(k)] for i in range(k)]
    mu = [rng.uniform(-5, 5) for _ in range(k)]
    root = scale ** 0.5
    out += ["%d %d" % (m, k), " ".join("%.9f" % v for v in mu)]
    out += [" ".join("%.12f" % S[max(i, j)][min(i, j)] for j in range(k)) for i in range(k)]
    out += [" ".join("%.6f" % (c + 1.5 * root * rng.gauss(0, 1)) for c in mu) for _ in range(m)]
print("\n".join(out))
