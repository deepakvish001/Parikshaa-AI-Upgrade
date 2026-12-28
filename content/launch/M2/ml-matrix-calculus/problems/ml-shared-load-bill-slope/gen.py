import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "long")
    m = n if full else rng.randint(1, n)
    k = d if full else rng.randint(1, d)
    top = 100 if kind == "big" else 5

    def v():
        return rng.randint(-top * 100, top * 100) / 100
    M = [[v() for _ in range(k)] for _ in range(k)]
    if kind == "skew":
        for i in range(k):
            M[i][i] = 0.0
            for j in range(i):
                M[i][j] = -M[j][i]
    if kind == "upper":
        M = [[M[i][j] if j >= i else 0.0 for j in range(k)] for i in range(k)]
    out.append("%d %d" % (m, k))
    out += [" ".join("%.2f" % x for x in r) for r in M]
    out.append(" ".join("%.2f" % (0 if kind == "skew" else v()) for _ in range(k)))
    out += [" ".join("%.2f" % v() for _ in range(k)) for _ in range(m)]
print("\n".join(out))
