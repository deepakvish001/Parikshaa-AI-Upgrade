import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
rows = A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    k = rows if kind == "full" else rng.randint(1, rows)
    spread = {"mild": 1.0, "full": 1.5, "wild": 40.0}.get(kind, 2.0)
    base = {"up": 2400, "down": -2400, "wild": rng.choice([-2000, 0, 2000]), "full": 1500}.get(kind, 0)
    lb = [rng.uniform(-30, 30) - base for _ in range(m)]
    lf = [x + 2 * base + rng.gauss(0, spread) for x in lb]
    if kind == "same":
        lf = [x + 3 for x in lb]
    holes = kind == "holes" or rng.random() < 0.2
    keep = rng.randrange(m)
    f = ["-inf" if holes and i != keep and rng.random() < 0.4 else "%.3f" % x for i, x in enumerate(lf)]
    out += ["%d %d" % (k, m), " ".join(f), " ".join("%.3f" % x for x in lb)]
    for _ in range(k):
        top = rng.choice([1, 10, 1000])
        out.append(" ".join("%.2f" % rng.uniform(-top, top) for _ in range(m)))
print("\n".join(out))
