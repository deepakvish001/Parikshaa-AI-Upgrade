import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, dmax, kmax, kind = A[0], A[1], A[2], A[3], A[4], A[5]
names = ["spherical", "diag", "tied", "full"]
out = [str(t)]
for _ in range(t):
    c = m if kind == "full" else rng.randint(1, m)
    d = dmax if kind == "full" else rng.randint(1, dmax)
    n = 1 if kind == "tie" and rng.random() < 0.6 else rng.randint(2, 1000000 if kind in ("full", "big") else 500)
    out.append("%d %d %d" % (n, d, c))
    base = -rng.randint(10, 400)
    for _ in range(c):
        k = rng.randint(1, kmax)
        if kind == "tie":
            fit = rng.choice([-40, -40, -38])
        elif kind == "full":
            fit = rng.uniform(-1000000, 1000000)
        else:
            fit = base + rng.uniform(0, 9) * k
        out.append("%s %d %.2f" % (rng.choice(names), k, fit))
print("\n".join(out))
