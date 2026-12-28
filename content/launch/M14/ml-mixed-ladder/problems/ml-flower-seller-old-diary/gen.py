import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "deep", "many")
    m = n if full else rng.randint(1, n)
    d, c, h = (8, 1 if kind == "many" else 4, 8) if full else (rng.randint(1, 4), rng.randint(1, 3), rng.randint(1, 3))
    size = {"mix": 1.5, "huge": 20.0, "full": 1.0, "deep": 20.0, "many": 1.0, "flat": 0.0, "far": 20.0}[kind]
    if kind == "flat":
        prices = [rng.choice([0, 0.05, 0.5, 100]) for _ in range(h)]
    elif kind in ("full", "many"):
        prices = [round(2.0 ** -k, 2) for k in range(h)]
    else:
        prices = [rng.choice([0, 0.1, 0.5, 1, 2.25, 100]) for _ in range(h)]
    out += ["%d %d %d %d" % (m, d, c, h), " ".join("%.2f" % p for p in prices)]
    for _ in range(m):
        if kind == "far":
            row = [-size + rng.random() for _ in range(d)]
            if rng.random() < 0.5:
                row = [-v for v in row]
        else:
            row = [rng.uniform(-size, size) for _ in range(d)]
        out.append(" ".join("%.2f" % v for v in row))
    for _ in range(m):
        out.append(" ".join("%.2f" % rng.uniform(0, 100) for _ in range(c)))
print("\n".join(out).replace("-0.00", "0.00"))
