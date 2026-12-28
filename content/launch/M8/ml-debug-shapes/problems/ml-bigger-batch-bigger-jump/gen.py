import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, size, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for c in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    k = 10 if kind == "full" else rng.randint(1, 5)
    s = size if kind == "full" else rng.randint(1, size)
    if kind == "over":
        s = m + rng.randint(0, size)
    top = rng.choice([1, 2, 3])
    lr = max(0.0001, round(rng.uniform(0.3, 0.9) / (k * top * top + 1), 4))
    w = [rng.uniform(-4, 4) for _ in range(k)]
    b = rng.uniform(-5, 15)
    out.append("%d %d %d %.4f" % (m, k, s, lr))
    row = None
    for i in range(m):
        if row is None or kind != "copies" or i % s == 0:
            x = [round(rng.uniform(-top, top), 2) for _ in range(k)]
            y = sum(p * q for p, q in zip(x, w)) + b + rng.gauss(0, 1)
            row = " ".join("%.2f" % v for v in x + [max(-60, min(60, y))])
        out.append(row)
print("\n".join(out))
