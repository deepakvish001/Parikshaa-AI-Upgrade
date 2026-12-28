import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "ends")
    m, c = (n, k) if full else (rng.randint(1, n), rng.randint(1, k))
    limit = 0.25 if kind == "top" else round(rng.choice([0.01, 0.05, 0.1, 0.2, rng.uniform(0.001, 0.25)]), 3)
    wide = [rng.choice([1, 3, 6, 12]) for _ in range(c)]
    shift = [rng.choice([0, 0, -4, 4]) for _ in range(c)]
    out.append("%d %d %.3f" % (m, c, limit))
    for _ in range(m):
        row = [rng.gauss(shift[j], wide[j]) for j in range(c)]
        if kind == "top":
            row = [rng.choice([0, 0, 0.001, -0.001, 0.5]) for _ in range(c)]
        if kind == "ends":
            row = [rng.choice([-1000, 1000, 900.5, -750, 0, 1]) for _ in range(c)]
        if kind == "few":
            row = [rng.choice([-9, 0, 9]) for _ in range(c)]
        out.append(" ".join("%.3f" % max(-1000, min(1000, v)) for v in row))
print("\n".join(out))
