import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n0, m0, kind = A[0], A[1], A[2], A[3], A[4]


def rate(kd, eta, beta, h):
    keep = 1 - eta * h
    a, b = (beta + keep, beta) if kd == 0 else ((1 + beta) * keep, beta * keep)
    d = a * a - 4 * b
    return (abs(a) + math.sqrt(d)) / 2 if d >= 0 else math.sqrt(b)


out = [str(t)]
for _ in range(t):
    full = kind == "full"
    n = n0 if full else rng.randint(1, n0)
    m = m0 if full else rng.randint(1, m0)
    lo = rng.choice([0.05, 0.2, 1, 2])
    hi = lo * rng.choice([1.5, 4, 9, 30]) if not full else lo * 45
    h = ["%.4g" % math.exp(rng.uniform(math.log(lo), math.log(hi))) for _ in range(n)]
    if kind == "same":
        h = [h[0]] * n
    v = [float(x) for x in h]
    a, z = min(v), max(v)
    while True:
        rows = []
        for _ in range(m):
            kd = rng.randint(0, 1)
            eta = rng.uniform(0.2, 2.6) / z
            beta = rng.choice([0, rng.random(), rng.uniform(0.6, 1), rng.random()])
            if kind == "tuned" or rng.random() < 0.15:
                r = (math.sqrt(z) - math.sqrt(a)) / (math.sqrt(z) + math.sqrt(a))
                kd, eta, beta = 0, 4 / (math.sqrt(z) + math.sqrt(a)) ** 2 * rng.uniform(0.9, 1.1), min(1, r * r * rng.uniform(0.9, 1.3))
            if kind == "away":
                eta, beta = min(99, rng.uniform(2.1, 5) / z * (1 + (kd == 0) * 1.2)), rng.uniform(0.4, 1.4)
            rows.append((kd, max(0.0001, float("%.5f" % eta)), float("%.4f" % beta)))
        low = min(max(rate(*s, a), rate(*s, z)) for s in rows)
        first = next(r for r in (max(rate(*s, a), rate(*s, z)) for s in rows) if r < low + 1e-6)
        if any(low + 1e-7 < max(rate(*s, a), rate(*s, z)) < low + 1e-5 for s in rows):
            continue
        if abs(low - 1) < 1e-4 or abs(first - 1) < 1e-4:
            continue
        if 0.1 < first < 1:
            c = math.log(0.1) / math.log(first)
            if abs(c - round(c)) < 0.001:
                continue
        break
    out += ["%d %d" % (n, m), " ".join(h)] + ["%d %.5f %.4f" % s for s in rows]
print("\n".join(out))
