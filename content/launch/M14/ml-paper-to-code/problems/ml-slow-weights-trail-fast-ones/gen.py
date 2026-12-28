import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
out = [str(t)]
for i in range(t):
    mode = ["keep", "reset", "blend"][i % 3]
    if kind == "full":
        n, m, b, T, k, c = 1500, 20, 64, 6000, 5, 200
        mode = A[3]
    elif kind == "long":
        n, m, b, T, k, c = rng.randint(20, 40), 5, 7, rng.randint(200, 300), rng.randint(3, 12), 10
    else:
        n, m = rng.randint(1, 7), rng.randint(1, 3)
        b, k, c = rng.randint(1, n), rng.randint(1, 5), rng.randint(1, 4)
        T = k * rng.randint(1, 5) + (0 if kind == "whole" else rng.randint(0, k - 1))
    lr = round(rng.uniform(0.2, 1.4) / m, 3)
    beta = rng.choice([0.0, 0.5, 0.8, 0.9]) if kind != "heavy" else 0.95
    a = rng.choice([0.2, 0.5, 0.8]) if kind != "one" else 1.0
    if kind in ("full", "long"):
        lr, beta = 0.05, 0.9
    out += ["%d %d %d %d %d %d %s" % (n, m, b, T, k, c, mode), "%s %s %s" % (lr, beta, a)]
    true = [rng.uniform(-3, 3) for _ in range(m)]
    for _ in range(n):
        x = [round(rng.uniform(-1, 1), 2) for _ in range(m)]
        y = sum(p * q for p, q in zip(x, true)) + rng.gauss(0, 0.5)
        out.append(" ".join("%.2f" % v for v in x + [max(-10, min(10, y))]))
    out.append(" ".join("%.2f" % rng.uniform(-9, 9) for _ in range(m)))
    out.append(" ".join("%.4f" % (rng.uniform(0.01, 1.85) / lr) for _ in range(c)))
print("\n".join(out))
