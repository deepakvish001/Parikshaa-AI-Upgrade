import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    T, N = (n, m) if full else (rng.randint(1, n), rng.randint(1, m))
    out.append("%d %d" % (T, N))
    out.append(" ".join("%.2f" % rng.uniform(-3, 3) for _ in range(T)))
    out.append(" ".join("%.2f" % rng.uniform(-3, 3) for _ in range(T)))
    if kind.endswith("same"):
        out.append(" ".join(["%.3f" % rng.uniform(0.001, 2)] * T))
    else:
        top = rng.choice([0.05, 2])
        out.append(" ".join("%.3f" % rng.uniform(0.001, top) for _ in range(T)))
    rates = []
    for _ in range(N):
        if kind.endswith("tiny"):
            rates.append(rng.choice(["0", "-1e-12", "-3e-9", "-1e-7", "-2e-5", "-0.001"]))
        elif kind.endswith("zero"):
            rates.append(rng.choice(["0", "%.2f" % rng.uniform(-5, 0)]))
        else:
            rates.append("%.3f" % rng.uniform(-5, 0))
    out.append(" ".join(rates))
    for _ in range(2):
        out.append(" ".join("%.2f" % rng.uniform(-3, 3) for _ in range(N)))
print("\n".join(out))
