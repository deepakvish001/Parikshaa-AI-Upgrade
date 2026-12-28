import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    sigma = rng.choice([0.1, 0.5, 2.5, 6.0, 12.25, 40.0, 100.0])
    claim = round(rng.uniform(20, 60), 2)
    shift = {"true": 0.0, "full": rng.uniform(-2, 2) * sigma / m ** 0.5, "far": rng.choice([-1, 1]) * 3 * sigma, "fast": -1.2 * sigma / m ** 0.5}.get(kind, rng.uniform(-1, 1) * sigma)
    row = [min(500.0, max(0.0, rng.gauss(claim + shift, sigma))) for _ in range(m)]
    out += ["%d %.2f %.2f" % (m, claim, sigma), " ".join("%.2f" % x for x in row)]
print("\n".join(out))
