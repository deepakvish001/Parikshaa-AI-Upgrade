import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, B, K, d, M, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        b, k, e, m = B, K, d, M
    else:
        b, k, e, m = rng.randint(1, B), rng.randint(1, K), rng.randint(1, d), rng.randint(1, M)
    b0, b1 = rng.choice([(0.1, 20), (0.5, 8), (1, 4), (0.1, 12)])
    if kind == "flatbeta":
        b0 = b1 = rng.choice([1, 3, 7.5])
    rho = 1 if kind == "even" else rng.choice([0.5, 0.7, 1.5, 2, 3])
    s = 0 if kind == "sharp" else rng.choice([0.1, 0.3, 0.5, 1])
    end = rng.choice([0.001, 0.01, 0.05, 0.2])
    out.append("%d %d %d %d %g %g %g %g %g" % (b, k, e, m, b0, b1, end, rho, s))
    wide = 6 if kind == "far" else 1.5
    for _ in range(k):
        out.append(" ".join(["%.2f" % rng.uniform(0.2, 5)] + ["%.3f" % max(-20, min(20, rng.gauss(0, wide))) for _ in range(e)]))
    for _ in range(b):
        out.append(" ".join("%.3f" % rng.gauss(0, 1) for _ in range(e)))
print("\n".join(out))
