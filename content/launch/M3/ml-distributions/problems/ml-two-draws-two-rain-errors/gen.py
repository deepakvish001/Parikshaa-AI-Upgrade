import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    mean = 0.0 if kind == "centred" else rng.randint(-1000, 1000) / 10
    sd = {"flat": 0.0, "unit": 1.0}.get(kind, rng.randint(1, 500) / 10)
    u, v = [], []
    for _ in range((m + 1) // 2):
        a, b = rng.randint(0, 999999), rng.randint(0, 999999)
        if kind == "zero" and rng.random() < 0.5:
            a = rng.choice([0, 0, 1, 2])
        if kind == "top":
            a = 999999 - rng.randint(0, 50)
        if kind == "quarter":
            b = rng.choice([0, 125000, 250000, 375000, 500000, 625000, 750000, 875000])
        if kind in ("centred", "unit"):
            b = rng.randint(500000, 999999)
        u.append(a)
        v.append(b)
    out += ["%d %.1f %.1f" % (m, mean, sd), " ".join("%.6f" % (x / 1e6) for x in u), " ".join("%.6f" % (x / 1e6) for x in v)]
print("\n".join(out))
