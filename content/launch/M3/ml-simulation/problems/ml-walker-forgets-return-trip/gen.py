import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "steep", "far") else rng.randint(1, n)
    a = rng.choice([0, 0.5, 1, 2, 3.5, 6])
    b = rng.choice([0.2, 0.5, 1, 2])
    s = round(rng.uniform(0.2, 1.8), 2)
    x0 = round(rng.uniform(0.3, 2) * (a + 1) / b, 3)
    if kind == "steep":
        a, b = rng.randint(120, 200), rng.choice([0.05, 0.1, 0.5])
        s = round(rng.uniform(0.02, 0.15), 3)
        x0 = round((a + 1) / b, 3)
    if kind == "far":
        x0 = rng.choice([0.001, 5000])
        s = round(rng.uniform(0.3, 1), 2)
    if kind == "still":
        s = rng.choice([0, 0, 3])
    if kind == "zero":
        a = 0
    out.append("%d %s %s %s %s" % (m, x0, s, a, b))
    out.append(" ".join("%.4f" % max(-5, min(5, rng.gauss(0, 1))) for _ in range(m)))
    out.append(" ".join("%.6f" % max(0.000001, min(0.999999, rng.random())) for _ in range(m)))
print("\n".join(out))
