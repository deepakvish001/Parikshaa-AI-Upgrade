import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "far")
    k = m if full else rng.randint(1, m)
    days = rng.randint(max(2, n // 2), n) if full else rng.randint(2, n)
    if kind == "far":
        base = rng.choice([-1, 1]) * rng.uniform(900000, 999000)
        v = [base + rng.uniform(0, 5) for _ in range(k)]
    elif kind == "whole":
        v = [rng.randint(0, 3) for _ in range(k)]
    elif kind == "shift":
        base = rng.choice([5000, -7000, 900000])
        v = [base + rng.randint(0, 40) / 10 for _ in range(k)]
    elif kind == "wild":
        v = [rng.choice([0, 0, 0, 0, rng.uniform(-50, 50)]) for _ in range(k)]
    else:
        v = [rng.expovariate(0.1) if rng.random() < 0.7 else 0 for _ in range(k)]
    out += ["%d %d" % (k, days), " ".join("%.3f" % x for x in v)]
print("\n".join(out))
