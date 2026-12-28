import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "copies", "tall")
    m, k = (n, d) if full else (rng.randint(1, n), rng.randint(1, d))
    if kind == "roof":
        k = max(2, k)
    F = [[rng.choice([-2, -1, 0, 1, 2]) * 0.5 for _ in range(3)] for _ in range(k)]
    own = [rng.randint(5000, 40000) / 10000 for _ in range(k)]
    if kind == "apart":
        F = [[0.0] * 3 for _ in range(k)]
    cov = [[sum(a * b for a, b in zip(F[i], F[j])) + (own[i] if i == j else 0) for j in range(k)] for i in range(k)]
    if kind in ("roof", "copies"):
        for _ in range(max(1, k // 4)):
            a, b = rng.sample(range(k), 2)
            sign = rng.choice([1, 1, -1, 0])
            for j in range(k):
                cov[b][j] = sign * cov[a][j]
            for j in range(k):
                cov[j][b] = sign * cov[j][a]
    mean = [rng.randint(-200, 900) / 10 for _ in range(k)]
    out += ["%d %d" % (m, k), " ".join("%.1f" % v for v in mean)]
    out += [" ".join("%.4f" % (v + 0.0) for v in row) for row in cov]
    out += [" ".join("%.4f" % rng.gauss(0, 1) for _ in range(k)) for _ in range(m)]
print("\n".join(out))
