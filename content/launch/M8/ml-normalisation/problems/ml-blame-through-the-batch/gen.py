import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    N = n if full else rng.randint(1, n)
    D = d if full else rng.randint(1, d)
    out.append("%d %d %s" % (N, D, rng.choice(["0.00001", "0.001", "0.1"])))
    for _ in range(2):
        out.append(" ".join("%.2f" % rng.uniform(-3, 3) for _ in range(D)))
    centre = [rng.uniform(-900, 900) if kind == "far" else rng.uniform(-3, 3) for _ in range(D)]
    wide = [{"narrow": 0.03, "far": 5}.get(kind, rng.choice([0.5, 2, 10])) for _ in range(D)]
    if kind == "flat":
        wide = [rng.choice([0, 0, 1]) for _ in range(D)]
    for _ in range(N):
        out.append(" ".join("%.3f" % (c + rng.gauss(0, 1) * w) for c, w in zip(centre, wide)))
    for _ in range(N):
        out.append(" ".join("%.3f" % (rng.gauss(0.3, 1) * (1 if full else 4)) for _ in range(D)))
print("\n".join(out))
