import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    big = n > 100
    m = n if big else rng.randint(1, n)
    mean, sd = rng.uniform(20, 300), rng.uniform(3, 40)
    share = {"cut": 1.0, "known": 0.0, "far": 0.6, "same": 1.0}.get(kind, 0.4)
    mu, sigma = max(0.0, mean + rng.gauss(0, sd)), sd * rng.uniform(0.5, 2)
    if kind in ("far", "same"):
        mu, sigma = rng.uniform(0, 10), rng.choice([0.01, 0.1, 0.5, 1, 2, 5])
    one = rng.uniform(50, 1000)
    row = []
    for _ in range(m):
        x = min(1000.0, max(0.0, rng.gauss(mean, sd)))
        if rng.random() < share:
            c = one if kind == "same" else x * rng.uniform(0.6, 1)
            row.append("%.3f+" % c)
        else:
            row.append("%.3f" % x)
    rounds = 50 if big else rng.randint(1, 6)
    out += ["%d %d %.3f %.3f" % (m, rounds, mu, sigma), " ".join(row)]
print("\n".join(out))
