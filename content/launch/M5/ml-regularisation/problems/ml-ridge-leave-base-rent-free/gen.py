import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    k = d if kind in ("full", "wide") else rng.randint(1, d)
    if kind == "wide":
        m = rng.randint(1, max(1, k - 1))
    if kind == "full":
        lam = rng.choice([0.5, 20, 700.25])
    elif kind == "strong":
        lam = rng.randint(1000, 10000)
    else:
        lam = round(rng.uniform(0.5, 30), 2)
    mid = [rng.uniform(-10, 10) for _ in range(k)]
    if kind == "far":
        mid = [rng.choice([-17, 17]) for _ in range(k)]
    rate = [rng.uniform(-6, 6) for _ in range(k)]
    flat = rng.randrange(k) if kind == "flat" else -1
    base = rng.uniform(150, 350)
    out.append("%d %d %.2f" % (m, k, lam))
    for _ in range(m):
        row = [round(mid[j] + (0 if j == flat else rng.uniform(-3, 3)), 2) for j in range(k)]
        if kind == "twin" and k > 1:
            row[-1] = row[0]
        y = base + sum(r * (v - c) for r, v, c in zip(rate, row, mid)) + rng.gauss(0, 8)
        out.append(" ".join("%.2f" % v for v in row + [min(500.0, max(0.0, y))]))
print("\n".join(out))
