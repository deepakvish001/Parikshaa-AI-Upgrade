import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, sweeps, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "near") else rng.randint(2, n)
    r = sweeps if kind in ("full", "near") else rng.randint(1, sweeps)
    S = [[0.0] * m for _ in range(m)]
    for i in range(m):
        for j in range(i + 1):
            v = rng.uniform(-99, 99)
            if kind == "near" and i != j:
                v = rng.uniform(-0.5, 0.5)
            if kind == "holes" and i != j and rng.random() < 0.6:
                v = 0
            if kind == "even" and i == j:
                v = 1
            if kind == "even" and i != j:
                v = rng.uniform(-0.9, 0.9)
            S[i][j] = S[j][i] = v
    out += ["%d %d" % (m, r)] + [" ".join("%.4f" % (v + 0.0) for v in row) for row in S]
print("\n".join(out))
