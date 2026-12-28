import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("few", "many", "tall")
    m, k = (n, d) if full else (rng.randint(1, n), rng.randint(1, d))
    r = min(4, k)
    F = [[rng.gauss(0, 2) for _ in range(r)] for _ in range(k)]
    cov = [[0.0] * k for _ in range(k)]
    for i in range(k):
        for j in range(i + 1):
            cov[i][j] = cov[j][i] = sum(a * b for a, b in zip(F[i], F[j])) + (rng.uniform(0.3, 3) if i == j else 0)
    mean = [0.0 if kind == "zero" else rng.randint(100, 900) / 10 for _ in range(k)]
    gone = {"most": 0.8, "one": 0.0, "few": 0.4}.get(kind, 0.5)
    sets = [[rng.random() < gone for _ in range(k)] for _ in range(5 if kind == "few" else m)]
    if kind == "one":
        for s in sets:
            s[rng.randrange(k)] = True
    out += ["%d %d" % (m, k), " ".join("%.1f" % v for v in mean)]
    out += [" ".join("%.4f" % v for v in row) for row in cov]
    for i in range(m):
        f = [rng.gauss(0, 1) for _ in range(r)]
        s = sets[i % len(sets)]
        out.append(" ".join("?" if s[j] else "%.2f" % (mean[j] + sum(a * b for a, b in zip(F[j], f)) + rng.gauss(0, 1)) for j in range(k)))
print("\n".join(out))
