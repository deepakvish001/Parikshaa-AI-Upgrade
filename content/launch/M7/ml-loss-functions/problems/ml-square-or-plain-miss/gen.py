import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    top = 1000 if kind == "full" else rng.choice([3, 20, 100])
    a = [round(rng.uniform(-top, top), 2) for _ in range(m)]
    b = [round(max(-1000, min(1000, x + rng.gauss(0, 0.3 * top))), 2) for x in a]
    w = [round(rng.uniform(0, 10), 2) for _ in range(m)]
    if kind == "gaps":
        w = [x if rng.random() < 0.4 else 0 for x in w]
    if kind == "light":
        w = [round(rng.uniform(0, 0.5), 2) for _ in range(m)]
    how = "mean" if kind in ("light", "gaps") else rng.choice(["none", "sum", "mean"])
    if kind == "full" and seed % 2:
        how = "mean"
    out.append("%d %s %s" % (m, rng.choice(["square", "plain"]), how))
    out += [" ".join("%g" % x for x in row) for row in (a, b, w)]
print("\n".join(out))
