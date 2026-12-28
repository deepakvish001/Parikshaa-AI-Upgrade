import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, steps, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "slow")
    a, b = (n, d) if full else (rng.randint(1, n), rng.randint(1, d))
    s = steps if full else rng.randint(2, steps)
    if kind == "wide":
        a, b = 1, rng.randint(2, d)
    X = [[round(rng.uniform(-2, 2) * (3 if j == 0 and kind == "steep" else 1), 2) for j in range(b)] for _ in range(a)]
    if kind == "still":
        X = [[0.0] * b for _ in range(a)]
    w = [round(rng.uniform(-9, 9), 2) for _ in range(b)]
    y = [round(rng.uniform(-20, 20), 2) for _ in range(a)]
    size = sum(x * x for row in X for x in row) / a
    share = 0.02 if full else rng.uniform(0.2, 0.95)
    lr = min(5.0, share / size) if size > 0 else 1.0
    lr = max(1e-7, int(lr * 1e7) / 1e7)
    mu = 0 if kind == "zero" else rng.choice([0.5, 0.8, 0.9, 0.95, 0.99])
    out += ["%d %d %d" % (a, b, s), "%.7f %s" % (lr, mu), " ".join("%.2f" % x for x in w), " ".join("%.2f" % x for x in y)]
    out += [" ".join("%.2f" % x for x in row) for row in X]
print("\n".join(out))
