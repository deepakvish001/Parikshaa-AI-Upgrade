import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, steps, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    d, C = (8, 10) if full else (rng.randint(1, 4), rng.randint(2, 6))
    if kind == "two":
        C = 2
    s = steps if full else rng.randint(1, steps)
    true = [[rng.uniform(-2, 2) for _ in range(C)] for _ in range(d)]
    top = 0.0
    rows = []
    for _ in range(m):
        x = [round(rng.uniform(-3, 3), 2) for _ in range(d)]
        top = max(top, sum(v * v for v in x))
        z = [sum(x[j] * true[j][k] for j in range(d)) for k in range(C)]
        y = z.index(max(z))
        if kind == "noisy" and rng.random() < 0.3:
            y = rng.randrange(C)
        rows.append(" ".join("%.2f" % v for v in x) + " %d" % y)
    lr = min(2.0, max(0.0001, int(rng.uniform(0.5, 2) / max(top, 0.01) * 10000) / 10000))
    out.append("%d %d %d %d %.4f" % (m, d, C, s, lr))
    out += rows
    wide = {"far": 1000, "sure": 8}.get(kind, 1)
    for j in range(d):
        if kind == "sure":
            out.append(" ".join("%.2f" % (wide * v) for v in true[j]))
        else:
            out.append(" ".join("%.2f" % rng.uniform(-wide, wide) for _ in range(C)))
print("\n".join(out))
