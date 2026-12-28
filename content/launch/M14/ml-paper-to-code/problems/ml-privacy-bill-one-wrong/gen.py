import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
import numpy as np

seed, t, size, kind = A[0], A[1], A[2], A[3]
g = np.random.default_rng(seed)
F = np.concatenate(([0.0], np.cumsum(np.log(np.arange(1, 65)))))
AL, K = np.arange(2, 65), np.arange(65)
D = AL[:, None] - K[None, :]
CB = np.where(D >= 0, F[AL][:, None] - F[K][None, :] - F[np.abs(D)], -np.inf)


def bill(n, b, s, e, delta):
    if n == b:
        rho = AL / (2 * s * s)
    else:
        q = b / n
        L = CB + D * np.log1p(-q) + K * np.log(q) + (K * K - K) / (2 * s * s)
        top = L.max(1)
        rho = (top + np.log(np.exp(L - top[:, None]).sum(1))) / (AL - 1)
    return float((e * n // b * rho + np.log(1 / delta) / (AL - 1)).min())


def one_row(k):
    # a run with an epsilon that can be printed
    while True:
        b = int(g.choice([1, 5, 20, 64, 100, 250, 256, 600, 1000, 4000]))
        n = b * int(g.choice([1, 1, 2, 3] if k == "whole" else [2, 4, 10, 30, 100, 250, 1000]))
        if k == "rare":
            n = b * int(g.choice([500, 1000, 2000]))
        s = round(float(g.uniform(0.3, 0.8) if k == "quiet" else g.uniform(4, 20) if k in ("loud", "whole") else g.uniform(0.6, 6)), 2)
        e = int(g.choice([1, 2, 3, 5, 10, 20, 40, 60, 100, 200]))
        if n <= 1000000 and 0.4 <= (v := bill(n, b, s, e, delta)) <= 150:
            return n, b, s, e, v


out = [str(t)]
for i in range(t):
    k = str(g.choice(["any", "whole", "quiet", "loud", "rare"])) if kind == "mix" else kind
    full = kind == "full"
    p = 40 if full else int(g.integers(1, 5))
    m = size if full else int(g.integers(0, size + 1))
    B = int(g.integers(1, 2 * size + 2))
    C = round(float(g.uniform(0.1, 4)), 2)
    out.append("%d %d %d %.2f %.2f %.3f" % (p, m, B, C, g.uniform(0.3, 5), g.uniform(0.05, 10)))
    out.append(" ".join("%.3f" % v for v in g.normal(size=p) * 2))
    out.append(" ".join("%.4f" % v for v in g.normal(size=p)))
    G = g.normal(size=(m, p)) * C / p ** 0.5 * g.choice([0.0, 0.3, 1.0, 2.0, 8.0], size=(m, 1))
    out += [" ".join("%.3f" % v for v in row) for row in G]
    delta = float(g.choice([0.01, 0.001, 0.0001, 0.00001, 0.000001, 0.0000001]))
    count = 8 if full else int(g.integers(2, 6))
    odd = int(g.integers(count))
    out.append("%d %.7f" % (count, delta))
    for r in range(count):
        while True:
            n, b, s, e, v = one_row(k)
            said = round(v, 2)
            if r == odd:
                said = round(v * float(g.choice([g.uniform(0.4, 0.9), g.uniform(1.1, 2.0)])), 2)
                if abs(said - v) < 0.12 or not 0.3 <= said <= 190:
                    continue
                if not bill(n, b, 0.35, e, delta) > said > bill(n, b, 50.0, e, delta) + 0.02:
                    continue
            break
        out.append("%d %d %.2f %d %.2f" % (n, b, s, e, said))
print("\n".join(out))
