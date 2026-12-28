import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("tiny", "huge", "wide", "tall")
    m, k = (n, d) if full else (rng.randint(1, n), rng.randint(1, d))
    scale = {"tiny": 0.03, "huge": 25.0}.get(kind, 1.0)
    F = [[rng.gauss(0, 0.8) for _ in range(3)] for _ in range(k)]
    own = [rng.uniform(0.4, 1.6) for _ in range(k)]
    if kind == "close":
        own = [rng.uniform(0.01, 0.05) for _ in range(k)]
    if kind == "apart":
        F = [[0.0] * 3 for _ in range(k)]
    cov = [[0.0] * k for _ in range(k)]
    for i in range(k):
        for j in range(i + 1):
            v = sum(a * b for a, b in zip(F[i], F[j])) + (own[i] if i == j else 0)
            cov[i][j] = cov[j][i] = v * scale * scale
    mean = [rng.randint(-300, 300) / 10 for _ in range(k)]
    out += ["%d %d" % (m, k), " ".join("%.1f" % v for v in mean)]
    out += [" ".join("%.6f" % v for v in row) for row in cov]
    for _ in range(m):
        f = [rng.gauss(0, 1) for _ in range(3)]
        out.append(" ".join("%.4f" % (mean[i] + scale * (sum(a * b for a, b in zip(F[i], f)) + rng.gauss(0, 1.2))) for i in range(k)))
print("\n".join(out))
