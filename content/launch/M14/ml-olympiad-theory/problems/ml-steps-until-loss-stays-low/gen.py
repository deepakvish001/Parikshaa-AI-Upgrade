import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, n, q, kind = A[0], A[1], A[2], A[3], A[4]


def exact(h, eta, eps):
    """The count before rounding up, or None when it is too near a whole number."""
    most = 0.0
    for x in h:
        s = eta * x
        if s != 2 and abs(s - 2) < 2e-4:
            return None
        if x / 2 <= eps or s >= 2 or s == 1:
            continue
        r = math.log1p(-s) if s < 1 else math.log1p(s - 2)
        most = max(most, math.log(x / (2 * eps)) / 2 / -r)
    return None if most > 1e-6 and abs(most - round(most)) < 2e-5 or 0 < most <= 1e-6 else most


def number(v):
    return "%.6g" % v


out = [str(t)]
for _ in range(t):
    m, k = (n, q) if kind in ("full", "stiff") else (rng.randint(1, n), rng.randint(1, q))
    if kind in ("small", "quiet"):
        h = [rng.choice([0, 0.5, 1, 2, 3, 4, 5, 8]) for _ in range(m)]
        eps = rng.choice([0.3, 0.07, 0.011, 1.7]) if kind == "small" else rng.choice([1.3, 2.2, 4.1, 5])
    elif kind == "stiff":
        h = [rng.uniform(0.0001, 0.001) for _ in range(m // 2)] + [10 ** rng.uniform(-4, 4) for _ in range(m - m // 2)]
        eps = 10 ** rng.uniform(-8.9, -5)
    elif kind == "full":
        h = [10 ** rng.uniform(-3, 3) for _ in range(m)]
        eps = 10 ** rng.uniform(-6, -1)
    else:
        h = [rng.uniform(0.3, 6) for _ in range(m)]
        eps = 10 ** rng.uniform(-3, 0.3)
    h = [float(number(x)) for x in h]
    eps = float(number(eps))
    top = max(h) or 1.0
    etas = []
    while len(etas) < k:
        x = rng.random()
        eta = 2 / top if x < 0.1 else rng.uniform(1.9, 3) / top if x < 0.2 else rng.uniform(0.05, 1.9) / top if x < 0.9 or kind != "stiff" else 0.0001
        eta = float(number(max(0.0001, min(10000, eta))))
        if exact(h, eta, eps) is not None:
            etas.append(eta)
    show = lambda v: ("%.12f" % v).rstrip("0").rstrip(".")
    out += ["%d %d %s" % (m, k, show(eps)), " ".join(map(show, h)), " ".join(map(show, etas))]
print("\n".join(out))
