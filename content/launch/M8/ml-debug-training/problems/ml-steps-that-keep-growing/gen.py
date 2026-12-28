import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for case in range(t):
    m = n if kind in ("full", "ones") else rng.randint(1, n)
    d = 8 if kind == "full" else rng.randint(1, 5)
    size = rng.randint(1, max(1, m // 2 + 1))
    epochs = rng.randint(1, 6)
    if kind == "ones":
        size, epochs = 1, 2
    if kind == "full":
        size, epochs = 32, 10
    if kind == "whole":
        size, epochs = m + rng.randint(0, 3), rng.choice([1, 1, 2, 5])
    if kind == "short":
        m = max(3, m)
        size = m - 1
    X = [[round(rng.uniform(-3, 3), 2) for _ in range(d)] for _ in range(m)]
    true = [rng.uniform(-6, 6) for _ in range(d)]
    y = [round(20 + sum(p * q for p, q in zip(r, true)) / d + rng.uniform(-4, 4), 1) for r in X]
    top = max(1 + sum(v * v for v in r) for r in X)
    lr = max(0.0001, int(rng.uniform(0.3, 0.95) / top * 10000) / 10000)
    out.append("%d %d %d %d %.4f" % (m, d, size, epochs, lr))
    out += [" ".join("%.2f" % v for v in r) for r in X]
    out.append(" ".join("%.1f" % v for v in y))
    out.append(" ".join("%.1f" % rng.uniform(-5, 5) for _ in range(d + 1)))
print("\n".join(out))
