import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    N, D = (n, d) if kind in ("full", "tiny", "huge") else (rng.randint(1, n), rng.randint(1, d))
    size = {"tiny": 0.00001, "huge": 5000.0, "full": 1.0}.get(kind) or rng.choice([0.0001, 0.1, 1.0, 30.0])
    M = [[rng.gauss(0, 1) for _ in range(D)] for _ in range(D)]
    S = [[0.0] * D for _ in range(D)]
    for i in range(D):
        for j in range(i + 1):
            v = sum(a * b for a, b in zip(M[i], M[j])) / D + (0.4 if i == j else 0)
            S[i][j] = S[j][i] = v * size
    root = size ** 0.5
    mu = [rng.uniform(-3, 3) * root for _ in range(D)]
    out += ["%d %d" % (N, D), " ".join("%.5f" % v for v in mu)]
    for _ in range(N):
        out.append(" ".join("%.5f" % (m + rng.gauss(0.3, 1.2) * root) for m in mu))
    out += [" ".join("%.7g" % v for v in row) for row in S]
print("\n".join(out))
