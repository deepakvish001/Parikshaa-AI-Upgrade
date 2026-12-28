import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    top = {"calm": 5, "mid": 60, "huge": 1000, "full": 1000}[kind]
    z = [rng.uniform(-top, top) for _ in range(m)]
    if kind == "huge":
        z = [v if rng.random() < 0.7 else rng.choice([-1000, -710, -38, 0, 38, 710, 1000]) for v in z]
    if kind == "full":
        z = [v if rng.random() < 0.2 else rng.gauss(0, 4) for v in z]
    y = [int(rng.random() < (0.1 if kind == "full" else 0.5)) for _ in range(m)]
    out.append("%d %g" % (m, round(rng.choice([rng.uniform(0.1, 2), rng.uniform(2, 100)]), 2)))
    out.append(" ".join("%g" % round(v, 3 if abs(v) < 100 else 1) for v in z))
    out.append(" ".join(map(str, y)))
print("\n".join(out))
