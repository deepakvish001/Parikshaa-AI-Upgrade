import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    hit = rng.choice([0, 0.1, 0.25, 0.3, 0.45, 0.6, 0.9])
    busy = rng.choice([0.5, 0.6, 0.7, 0.8, 1])
    least = rng.randint(0, 3)
    tin, tout, vin, vout = rng.randint(50, 4000), rng.randint(10, 800), rng.randint(1000, 20000), rng.randint(100, 2000)
    top = 30 if kind != "full" else 1000
    load = [rng.randint(0, top * 100) / 100 for _ in range(m)]
    if kind == "whole":
        hit, busy = rng.choice([0, 0.5]), rng.choice([0.1, 0.2, 0.3, 0.7])
        tin, vin, tout, vout = 100, 1000, 0, 100
        load = [rng.randint(0, 40) for _ in range(m)]
    if kind == "low":
        least = rng.randint(2, 20)
        load = [rng.randint(0, 300) / 100 for _ in range(m)]
    if kind == "spike":
        load = [rng.randint(0, 100) / 100 for _ in range(m)]
        load[rng.randrange(m)] = 90.5
    out += ["%d %g %g %d %.2f %.2f" % (m, hit, busy, least, rng.randint(1000, 60000) / 100, rng.randint(0, 500) / 100),
            "%d %d %d %d" % (tin, tout, vin, vout), " ".join("%.2f" % v for v in load)]
print("\n".join(out))
