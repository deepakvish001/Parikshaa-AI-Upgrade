import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "fall", "saw", "late") else rng.randint(1, n)
    y = [rng.uniform(-8, 8) for _ in range(m)]
    w = [rng.choice([0.1, 0.5, 1, 2, 10]) for _ in range(m)]
    rise = [rng.choice([0, 0.5, 1, 2.25]) for _ in range(m - 1)]
    if kind == "tie":
        y = [rng.randint(0, 3) for _ in range(m)]
        w = [rng.choice([1, 2]) for _ in range(m)]
        rise = [rng.choice([0, 0, 1]) for _ in range(m - 1)]
    if kind == "good":
        y = [1.5 * i - 6 + rng.uniform(-0.6, 0.6) for i in range(m)]
        rise = [rng.choice([0, 0.5, 1]) for _ in range(m - 1)]
    if kind == "full":
        y = [-80 + 160 * i / m + rng.gauss(0, 6) for i in range(m)]
        w = [rng.uniform(0.1, 10) for _ in range(m)]
        rise = [rng.choice([0, 0, 0, 0.01, 0.02]) for _ in range(m - 1)]
    if kind == "fall":
        y = [20 - 40 * i / m for i in range(m)]
        w = [rng.uniform(0.1, 2) for _ in range(m)]
        rise = [rng.choice([0, 0.01]) for _ in range(m - 1)]
    if kind == "late":
        y = [-20 + 40 * i / m for i in range(m)]
        for i in range(m - m // 10, m):
            y[i] = -90
        w = [rng.uniform(0.1, 3) for _ in range(m)]
        rise = [0.0] * (m - 1)
    out += [str(m), " ".join("%.2f" % max(-100, min(100, z)) for z in y), " ".join("%.2f" % z for z in w)]
    if m > 1:
        out.append(" ".join("%.2f" % z for z in rise))
print("\n".join(out))
