import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    share = {"none": 0.0, "all": 1.0, "rare": 0.05}.get(kind, rng.choice([0.2, 0.5, 0.8]))
    alpha = rng.choice([0.01, 0.05, 0.1, 0.25, 0.5])
    real = [1 if rng.random() < share else 0 for _ in range(m)]
    ps = []
    for r in real:
        p = rng.random() ** (4 if r else 1)
        if kind == "line" and rng.random() < 0.5:
            p = alpha + rng.choice([-0.0001, 0, 0, 0.0001])
        ps.append(p)
    out += ["%d %.4f" % (m, alpha), " ".join("%.4f" % p for p in ps), " ".join(map(str, real))]
print("\n".join(out))
