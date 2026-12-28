import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n1, n2, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        p, q, m = n1, n2, k
    else:
        p, q, m = rng.randint(2, n1), rng.randint(2, n2), rng.randint(1, k)
    cols = []
    for _ in range(m):
        ca, cb = rng.uniform(10, 500), 0
        cb = ca + rng.uniform(-5, 5)
        sa, sb = rng.choice([0.5, 3, 40]), rng.choice([0.5, 3, 40])
        mode = rng.random()
        if kind == "flat" and mode < 0.4:
            sa = sb = 0
        elif kind == "flat" and mode < 0.6:
            sa = 0
        elif kind == "flat" and mode < 0.8:
            sb = 0
        if kind == "few":
            col = [rng.randint(0, 2) for _ in range(p + q)]
        else:
            col = [min(1000, max(0, rng.gauss(ca, sa))) for _ in range(p)] + [min(1000, max(0, rng.gauss(cb, sb))) for _ in range(q)]
        cols.append(["%.2f" % v for v in col])
    out.append("%d %d %d" % (p, q, m))
    out += [" ".join(col[i] for col in cols) for i in range(p + q)]
print("\n".join(out))
