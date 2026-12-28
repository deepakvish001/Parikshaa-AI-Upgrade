import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]


def rule(district, p):
    if district == 0:
        return lambda x: 40.0 if x[0] > 50 else 20.0
    r = random.Random(district * 6151 + 29)
    parts = []
    for j, shape in zip(r.sample(range(p), 4), r.sample(["ramp", "hump", "step", "wave"], 4)):
        parts.append((j, shape, r.uniform(18, 28), r.uniform(30, 70), r.random() < 0.5))

    def truth(x):
        value = 10.0
        for j, shape, high, c, flip in parts:
            z = x[j] - c
            if shape == "ramp":
                s = min(1.0, max(0.0, (z + 25) / 50))
            elif shape == "hump":
                s = math.exp(-(z / 16) ** 2)
            elif shape == "step":
                s = 1.0 if z > 0 else 0.0
            else:
                s = 0.5 + 0.5 * math.sin(z / 11)
            value += high * (1 - s if flip else s)
        return value
    return truth


out = [str(t)]
for case in range(t):
    district = 0 if kind == "practice" else seed * 40 + case + 1
    p = 6 if kind == "six" else 4 if kind == "four" else rng.randint(4, 6)
    if kind == "practice":
        p, n = rng.randint(1, 2), rng.randint(20, 40)
        low, high = rng.choice([10.0, 20.5, 30.0]), rng.choice([70.5, 80.0, 90.0])
    truth = rule(district, p)
    farms = []
    for i in range(n + m):
        x = [round(rng.uniform(0, 100), 1) for _ in range(p)]
        if kind == "practice":
            # one low and one high reading in each case, so a small group cannot mislead
            x[0] = high if i % 2 else low
        if kind == "whole":
            x = [float(round(v / 4) * 4) for v in x]
        farms.append(x)
    show = lambda x: " ".join("%g" % v for v in x)
    out.append("%d %d %d %d" % (district, n, m, p))
    for i, x in enumerate(farms[:n]):
        v = truth(x) + (0 if kind == "practice" else rng.gauss(0, 3))
        if (i in (2, 5)) if kind == "practice" else rng.random() < 0.25:
            u = rng.random()
            if kind == "practice":
                v = v * 3 if u < 0.7 else v * 10 if u < 0.85 else 0
            else:
                v = v * rng.uniform(1.6, 2.8) if u < 0.85 else v * rng.uniform(5, 12) if u < 0.92 else 0
        out.append("%s %.1f" % (show(x), max(0.0, v)))
    out += [show(x) for x in farms[n:]]
print("\n".join(out))
