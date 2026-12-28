import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m, k, g = (n, d, q) if full else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, q))
    top = 1000 if kind == "big" else 10
    lam = 0 if kind == "free" else rng.randint(1, 50) / 10

    def v():
        return rng.randint(-top * 10, top * 10) / 10
    out.append("%d %d %d %.1f" % (m, k, g, lam))
    for _ in range(m):
        s = rng.randint(0, 40) / 10
        if kind == "holes" and rng.random() < 0.7:
            s = 0
        if kind == "same":
            s = 2.5
        out.append(" ".join("%.1f" % v() for _ in range(k + 1)) + " %.1f" % s)
    out += [" ".join("%.1f" % v() for _ in range(k + 1)) for _ in range(g)]
print("\n".join(out))
