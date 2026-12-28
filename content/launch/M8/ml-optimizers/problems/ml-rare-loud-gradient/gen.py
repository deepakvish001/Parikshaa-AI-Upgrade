import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, runs, steps, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    R = runs if kind in ("full", "truth") else rng.randint(1, runs)
    T = steps if kind in ("full", "truth") else rng.randint(1, steps)
    lo = round(rng.uniform(-10, 8), 2)
    hi = round(rng.uniform(lo + 0.1, 10), 2)
    lr = rng.uniform(0.01, 0.6)
    b1, b2 = rng.choice([0, 0.5, 0.9]), rng.choice([0, 0.2, 0.5, 0.9, 0.99])
    if kind == "truth":
        lo, hi, b1, b2 = -1.0, 1.0, 0.0, 0.2
    if kind == "wall":
        lr, hi = 1.0, round(lo + 0.5, 2)
    out.append("%d %d %.2f %.2f %.4f %s %s %s" % (R, T, lo, hi, lr, b1, b2, rng.choice(["0.00000001", "0.001", "0.1"])))
    for _ in range(R):
        p = rng.choice([1, 2, 3, 4, 5, 7, 10, 25])
        if kind == "truth":
            p = rng.randint(3, 12)
        quiet = rng.choice([1, round(rng.uniform(0, 5), 2)])
        loud = min(100, round(quiet * p * rng.uniform(0.6, 1.6), 2))
        if kind == "truth":
            loud = round(quiet * p * 1.1, 2)
        if kind == "zero":
            quiet, loud = rng.choice([(0, 3), (2, 0), (0, 0), (1, p - 1)])
        s = rng.choice([lo, hi, round(rng.uniform(lo, hi), 2)])
        out.append("%s %s %d %d %.2f" % (loud, quiet, p, rng.randrange(p), s))
print("\n".join(out))
