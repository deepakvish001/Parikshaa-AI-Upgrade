import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, steps, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for case in range(t):
    full = kind == "full"
    m = n if full else rng.randint(1, n)
    d = 10 if full else rng.randint(1, 6)
    s = steps if full else rng.randint(1, steps)
    size = 200 if full else rng.randint(1, 8)
    if kind == "single":
        size = 1
    rate = rng.choice([0.1, 0.25, 0.3, 0.5, 0.6, 0.8])
    if kind == "none":
        rate = 0.0
    if kind == "calm" and case % 3 == 0:
        s = 1
    true = [rng.uniform(-2, 2) for _ in range(d)]
    top, rows = 0.0, []
    for _ in range(m):
        x = [round(rng.uniform(-3, 3), 2) for _ in range(d)]
        top = max(top, sum(v * v for v in x))
        label = 1 if sum(a * c for a, c in zip(x, true)) + rng.gauss(0, 0.5) > 0 else 0
        rows.append(" ".join("%.2f" % v for v in x) + " %d" % label)
    lr = max(0.0001, int(rng.uniform(1, 4) * (1 - rate) ** 2 / (1 + top) * 10000) / 10000)
    out.append("%d %d %d %d %d" % (m, d, size, s, rng.randint(0, 2 ** 31 - 1)))
    out.append("%.4f %.2f %.2f" % (lr, rate, rng.uniform(-1, 1)))
    out.append(" ".join("%.2f" % rng.uniform(-2, 2) for _ in range(d)))
    out += rows
print("\n".join(out))
