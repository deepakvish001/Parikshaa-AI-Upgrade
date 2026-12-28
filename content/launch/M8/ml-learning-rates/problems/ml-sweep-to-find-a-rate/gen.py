import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "wild") else rng.randint(3, n)
    lo = rng.choice(["0.00000001", "0.000001", "0.00001", "0.001", "0.02"])
    hi = rng.choice(["0.1", "1", "10", "100"])
    beta = rng.choice([0, 0.5, 0.8, 0.9, 0.98])
    factor = rng.choice([1.5, 2, 4])
    skip = rng.choice([1, 1, 2, 3]) if m < 40 else rng.choice([1, 5, 10, 40])
    start, floor = rng.randint(20, 90) / 10, rng.randint(1, 15) / 10
    middle, boom = rng.uniform(0.4, 0.6), rng.uniform(0.75, 0.95)
    if kind == "full":
        boom, floor, factor, beta, skip = 0.97, 1.5, 6, 0.98, 500
    noise = 0.3 if kind != "wild" else 1.0
    losses = []
    for i in range(m):
        u = i / (m - 1)
        v = floor + (start - floor) / (1 + 2.718 ** ((u - middle) * 18)) + rng.gauss(0, noise)
        if u > boom:
            v += 2.718 ** min(12, (u - boom) * (60 if m > 20 else 25))
        if kind == "wild" and rng.random() < 0.01:
            v *= 5
        if kind == "whole":
            v = rng.randint(0, 4)
        if kind == "rise":
            v = 1 + 3 * u
        losses.append("%.4f" % max(0.0, v))
    if kind == "whole":
        beta, factor = rng.choice([0, 0.5]), rng.choice([2, 4, 50])
    out.append("%d %s %s %s %s %d" % (m, lo, hi, beta, factor, skip))
    out.append(" ".join(losses))
print("\n".join(out))
