import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, R, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
full = kind in ("full", "deep")


def err():
    if kind == "one":
        return rng.choice([0, 0, 0, 0, 100])
    if kind == "zero":
        return 0
    return round(rng.gauss(0, 1) ** 3 * 5, 2) if rng.random() < 0.8 else rng.randint(-100, 100)


def mark():
    # an odd last decimal that is not 5: no mark falls exactly on a border by accident
    return "%.4f" % ((rng.randrange(1000) * 10 + rng.choice([1, 3, 7, 9])) / 10000)


for _ in range(t):
    m, c, rr = (n, k, R) if full else (rng.randint(1, n), rng.randint(1, k), rng.randint(1, R))
    alpha = rng.choice([0.3, 0.5, 0.6, 0.7, 1])
    beta = rng.choice([0, 0.4, 0.5, 1])
    if kind == "flat":
        alpha = 0
    out += ["%d %d %d" % (m, c, rr), "%g %g %g" % (alpha, beta, rng.choice([0.01, 0.1, 0.5]))]
    out.append(" ".join("%g" % max(-100, min(100, err())) for _ in range(m)))
    for _ in range(rr):
        out.append(" ".join(mark() for _ in range(c)))
    for _ in range(rr):
        out.append(" ".join("%g" % max(-100, min(100, err())) for _ in range(c)))
print("\n".join(out))
