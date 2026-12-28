import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wild")
    m = n if full else rng.randint(1, n)
    k = d if full else rng.randint(1, d)
    if kind == "one":
        m = 1
    size, weight, rate = 3, 1.0 / k ** 0.5, 5
    if kind == "wild":
        size, weight, rate = 1000, 0.02 / k ** 0.5, 100
    if kind == "stuck":
        size, weight, rate = 1000, 1000, 100
    out.append("%d %d %.3f %.3f" % (m, k, max(0.001, rng.uniform(0.2, 1) * rate), rng.uniform(-2, 2)))
    out.append(" ".join("%.3f" % rng.uniform(-weight, weight) for _ in range(k)))
    for _ in range(m):
        out.append(" ".join("%.3f" % rng.uniform(-size, size) for _ in range(k)) + " %d" % rng.randint(0, 1))
print("\n".join(out))
