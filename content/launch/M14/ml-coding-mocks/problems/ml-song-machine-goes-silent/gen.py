import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    p, u = rng.randint(100, 10000) / 10000, rng.randint(0, 9999) / 10000
    if kind == "flat":
        z = [round(rng.uniform(-9, 9), 1)] * m
        p, u = rng.randint(1, 10) / 10, rng.randint(0, 9) / 10
    elif kind == "sure":
        z = [round(rng.uniform(-3, 3), 4) for _ in range(m)]
        z[rng.randrange(m)] = round(rng.uniform(5, 900), 4)
        p = rng.randint(5000, 9900) / 10000
    elif kind == "huge":
        z = [round(rng.choice([-1000, 0, 998, 999, 1000]) + rng.choice([0, -0.5]), 4) for _ in range(m)]
    elif kind == "late":
        z = [round(rng.uniform(-1, 1), 4) for _ in range(m)]
        p, u = rng.randint(2000, 6000) / 10000, rng.randint(8000, 9999) / 10000
    elif kind == "full":
        z = [round(rng.gauss(0, 1.5), 4) for _ in range(m)]
        p, u = rng.randint(8000, 9900) / 10000, rng.randint(9000, 9999) / 10000
    else:
        z = [float(rng.randint(-2, 2)) for _ in range(m)]
    z = [min(1000.0, max(-1000.0, v)) for v in z]
    out += ["%d %.4f %.4f" % (m, p, u), " ".join("%.4f" % v for v in z)]
print("\n".join(out))
