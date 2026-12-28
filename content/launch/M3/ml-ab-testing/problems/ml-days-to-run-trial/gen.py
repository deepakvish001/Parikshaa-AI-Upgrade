import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, kind = A[0], A[1], A[2]
out = [str(t)]
while len(out) <= t:
    p = round(rng.uniform(0.02, 0.9), 3)
    lift = round(rng.choice([-1, 1]) * rng.uniform(0.02, 0.6), 3)
    w = round(rng.uniform(0.05, 0.95), 2)
    if kind == "half":
        w = 0.5
    if kind == "rare":
        p, w = round(rng.uniform(0.001, 0.02), 4), round(rng.uniform(0.01, 0.1), 2)
    if kind == "drop":
        lift = -abs(lift)
    if kind == "huge":
        lift = rng.choice([-1, 1]) * round(rng.uniform(0.5, 0.95), 2)
    alpha = rng.choice([0.001, 0.01, 0.05, 0.1, 0.2])
    power = rng.choice([0.5, 0.7, 0.8, 0.9, 0.95, 0.99])
    if 0.0005 <= p * (1 + lift) <= 0.99:
        out.append("%g %g %g %g %g %d" % (p, lift, w, alpha, power, rng.choice([7, 90, 1500, 40000, 1000000])))
print("\n".join(out))
