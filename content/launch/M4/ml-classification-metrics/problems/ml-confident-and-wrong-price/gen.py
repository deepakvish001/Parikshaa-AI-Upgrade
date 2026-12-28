import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    eps = rng.choice([0.000001, 0.0001, 0.001, 0.01, 0.1])
    steps = rng.choice([4, 10, 100, 10000])
    prob, happened = [], []
    for _ in range(m):
        y = rng.randint(0, 1)
        if kind == "sure":
            p = rng.choice([0, 1, 0.0005, 0.9995, 0.05, 0.95, 0.5])
        elif kind == "good":
            p = min(1.0, max(0.0, rng.gauss(0.8 if y else 0.2, 0.2)))
        else:
            p = rng.randint(0, steps) / steps
        prob.append("%.4f" % p)
        happened.append(str(y))
    out += ["%d %.6f" % (m, eps), " ".join(prob), " ".join(happened)]
print("\n".join(out))
