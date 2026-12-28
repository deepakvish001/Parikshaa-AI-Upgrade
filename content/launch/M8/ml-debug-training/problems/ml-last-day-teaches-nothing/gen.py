import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, k, most, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    days = k if kind in ("full", "long") else rng.randint(1, k)
    if kind == "single":
        days = 1
    d = 6 if kind == "full" else rng.randint(1, 5)
    true = [rng.uniform(-2, 2) for _ in range(d)]
    top = 0.0
    body = []
    for _ in range(days):
        m = most if kind in ("full", "long") else rng.randint(1, most)
        body.append(str(m))
        for _ in range(m):
            x = [round(rng.uniform(-3, 3), 2) for _ in range(d)]
            top = max(top, sum(v * v for v in x))
            z = sum(p * q for p, q in zip(x, true))
            y = int(z + rng.gauss(0, 1) > 0)
            if kind == "late":
                y = 1
            if kind == "flip" and rng.random() < 0.5:
                y = 1 - y
            body.append(" ".join("%.2f" % v for v in x) + " %d" % y)
    lr = min(4.0, max(0.0001, int(rng.uniform(1, 4) / max(top, 0.01) * 10000) / 10000))
    wide = 20 if kind == "far" else 2
    out.append("%d %d %.4f" % (days, d, lr))
    out.append(" ".join("%.2f" % rng.uniform(-wide, wide) for _ in range(d)))
    out += body
print("\n".join(out))
