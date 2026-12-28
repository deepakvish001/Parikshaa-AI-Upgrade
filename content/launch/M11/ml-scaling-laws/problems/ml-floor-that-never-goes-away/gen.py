import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, q, kind = A[0], A[1], A[2], A[3], A[4]


def clear(N, y, w, powers):
    s = min(N)
    W = sum(w)
    my = sum(p * v for p, v in zip(w, y)) / W
    errors = [sum(p * (v - my) ** 2 for p, v in zip(w, y))]
    for b in powers:
        u = [(v / s) ** -b for v in N]
        mu = sum(p * v for p, v in zip(w, u)) / W
        a = sum(p * (v - mu) * (z - my) for p, v, z in zip(w, u, y)) / sum(p * (v - mu) ** 2 for p, v in zip(w, u))
        c = my - a * mu
        if c < 0:
            c, a = 0.0, sum(p * v * z for p, v, z in zip(w, u, y)) / sum(p * v * v for p, v in zip(w, u))
        if a <= 0:
            c, a = my, 0.0
        errors.append(sum(p * (z - c - a * v) ** 2 for p, v, z in zip(w, u, y)))
    low = min(errors)
    return not any(5e-11 < e - low < 2e-8 for e in errors)


out = [str(t)]
for _ in range(t):
    while True:
        nn = n if kind in ("full", "far") else rng.randint(2, n)
        qq = q if kind in ("full", "far") else rng.randint(1, q)
        lo, hi = (6, 9) if kind == "far" else (0, rng.choice([2, 4, 9]))
        N = [int(10 ** rng.uniform(lo, hi)) for _ in range(nn)]
        N[0] = min(N)
        N[1] = min(10 ** 9, max(N[1], 4 * N[0]))
        b = rng.uniform(1.8, 3) if kind == "far" else rng.uniform(0.05, 1.2)
        c = 0.0 if kind == "zero" else rng.uniform(0, 3)
        a = rng.uniform(1, 9)
        bend = rng.uniform(0.02, 0.2) if kind == "zero" else 0
        y = []
        for v in N:
            z = v / N[0]
            val = c + a * z ** -b - bend * math.log(z)
            if kind == "up":
                val = c + 1 + 0.2 * math.log(z)
            if kind == "tiny":
                val = rng.choice([1, 2, 3, 5])
            y.append(round(min(20, max(0.0001, val + rng.gauss(0, 0.05 if kind != "tiny" else 0))), 4))
        w = [rng.randint(1, 20) if rng.random() < 0.7 else 1 for _ in range(nn)]
        powers = sorted(rng.sample(range(1, 301), qq))
        if kind == "far":
            powers = sorted(rng.sample(range(150, 301), qq))
        powers = [v / 100 for v in powers]
        order = list(range(nn))
        rng.shuffle(order)
        N, y, w = [N[i] for i in order], [y[i] for i in order], [w[i] for i in order]
        if max(N) >= 4 * min(N) and (n * q > 20000 or clear(N, y, w, powers)):
            break
    out.append("%d %d %d" % (nn, qq, rng.choice([1, 10 ** 12, int(10 ** rng.uniform(2, 11))])))
    out += [" ".join(map(str, N)), " ".join("%.4f" % v for v in y), " ".join(map(str, w)), " ".join("%.2f" % v for v in powers)]
print("\n".join(out))
