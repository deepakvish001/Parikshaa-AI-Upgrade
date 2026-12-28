import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, c, p, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        N, C, P = n, c, p
    else:
        N, C, P = rng.randint(1, n), rng.randint(1, c), rng.randint(1, p)
    mix = rng.choice([0.0, 1.0, 0.7]) if kind == "ends" else round(rng.random(), 2)
    out.append("%d %d %d %.2f" % (N, C, P, mix))
    for _ in range(N):
        mode = {"wordless": rng.choice([0, 0, 1]), "avoid": 2}.get(kind, rng.randint(0, 2))
        w = rng.choice([0.0, 1.0, 20.0]) if kind == "ends" else round(rng.uniform(0, 12), 2)
        out.append("%d %.2f" % (mode, w))
        for _ in range(3):
            if kind == "flat" and rng.random() < 0.7:
                row = [round(rng.uniform(-3, 3), 2)] * (C * P)
            else:
                # each channel has its own level and spread
                row = []
                for _ in range(C):
                    a, b = rng.uniform(-3, 3), rng.uniform(0.1, 2)
                    row += [max(-10, min(10, rng.gauss(a, b))) for _ in range(P)]
            out.append(" ".join("%.2f" % v for v in row))
print("\n".join(out))
