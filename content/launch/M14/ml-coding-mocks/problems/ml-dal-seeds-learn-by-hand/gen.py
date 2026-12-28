import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, h, c, steps, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
out = [str(t)]


def table(rows, cols, spread, digits=2):
    for _ in range(rows):
        out.append(" ".join("%g" % max(-1000, min(1000, round(rng.gauss(0, spread), digits))) for _ in range(cols)))


for _ in range(t):
    full = kind == "full"
    a, b, e, k, s = (n, d, h, c, steps) if full else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, h), rng.randint(1, c), rng.randint(0, steps))
    if kind == "single":
        a = 1
    if kind == "flat":
        k = max(k, 2)
    rate = rng.choice([0.05, 0.1, 0.3, 0.5]) if kind != "slow" else 0.01
    lam = rng.choice([0, 0.01, 0.1]) if kind != "heavy" else rng.choice([0.5, 1])
    out.append("%d %d %d %d %d %g %g" % (a, b, e, k, s, rate, lam))
    y = [rng.randint(0, k - 1) for _ in range(a)]
    mid = [[rng.gauss(0, 1.2) for _ in range(b)] for _ in range(k)]
    for v in y:
        out.append(" ".join("%.2f" % (mid[v][j] + rng.gauss(0, 0.8)) for j in range(b)))
    out.append(" ".join(map(str, y)))
    if kind == "flat":
        for r in range(b + 1 + e + 1):
            out.append(" ".join(["0"] * (e if r <= b else k)))
    else:
        big = kind == "huge"
        table(b, e, 1 if big else 0.6)
        table(1, e, 0.5)
        table(e, k, 300 if big else 0.6)
        table(1, k, 1)
print("\n".join(out))
