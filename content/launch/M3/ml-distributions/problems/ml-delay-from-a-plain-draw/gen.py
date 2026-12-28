import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    k = n if kind == "full" else rng.randint(1, n)
    mean = rng.choice([1.0, 0.5, 1000.0]) if kind == "ends" else round(rng.uniform(0.5, 60), 1)
    draws, marks = [], []
    for _ in range(m):
        if kind == "top":
            u = 1 - rng.randint(1, 900) / 1e6
        elif kind == "low":
            u = rng.randint(0, 900) / 1e6
        else:
            u = rng.randint(0, 999999) / 1e6
        draws.append(u)
    for _ in range(k):
        if kind == "early":
            x = rng.uniform(-60, 5)
        elif kind == "ends":
            x = rng.choice([-10000, 10000, 0, -0.01, 0.01, mean])
        else:
            x = rng.uniform(-0.5, 4) * mean
        marks.append(x)
    out += ["%d %d %.1f" % (m, k, mean), " ".join("%.6f" % x for x in draws), " ".join("%.2f" % (x if abs(x) >= 0.005 else 0) for x in marks)]
print("\n".join(out))
