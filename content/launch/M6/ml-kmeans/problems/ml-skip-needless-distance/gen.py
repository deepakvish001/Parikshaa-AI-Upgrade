import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("town", "flat") else rng.randint(1, n)
    d = 2 if kind in ("town", "flat") else rng.randint(1, 3)
    k = 20 if kind == "town" else 12 if kind == "flat" else rng.randint(2, 5)
    rounds = 15 if kind in ("town", "flat") else rng.randint(1, 8)
    if kind in ("town", "knots"):
        mids = [[rng.uniform(-800, 800) for _ in range(d)] for _ in range(k)]
        rows = [[max(-1000, min(1000, rng.gauss(v, 60))) for v in rng.choice(mids)] for _ in range(m)]
    else:
        rows = [[rng.uniform(-1000, 1000) for _ in range(d)] for _ in range(m)]
    if kind == "empty":
        depots = [[rng.uniform(-1000, 1000) for _ in range(d)] for _ in range(k - 1)] + [[rng.uniform(990, 1000) for _ in range(d)]]
        rows = [[v / 3 for v in r] for r in rows]
    elif kind == "bad":
        depots = [[rng.uniform(-1000, -900) for _ in range(d)] for _ in range(k)]
    else:
        depots = [[rng.uniform(-900, 900) for _ in range(d)] for _ in range(k)]
    out.append("%d %d %d %d" % (m, k, d, rounds))
    out += [" ".join("%.2f" % v for v in r) for r in rows + depots]
print("\n".join(out))
