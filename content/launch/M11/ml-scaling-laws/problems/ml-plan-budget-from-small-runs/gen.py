import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, kmax, pmax, kind = A[0], A[1], A[2], A[3], A[4]


def exact(n, d):
    return int(n) * int(d) == int(n * d) and 6 * int(n) * int(d) == int(6 * n * d)


out = [str(t)]
for _ in range(t):
    k = kmax if kind == "full" else rng.randint(3, kmax)
    p = pmax if kind == "full" else rng.randint(1, pmax)
    al, be = round(rng.uniform(0.1, 0.8), 3), round(rng.uniform(0.1, 0.8), 3)
    E = round(rng.uniform(1.2, 3), 3)
    A_ = rng.uniform(0.5, 3) * 1e6 ** al
    B_ = rng.uniform(0.5, 3) * 1e8 ** be
    noise = 0 if kind == "exact" else rng.choice([0.001, 0.01, 0.05])
    pil = []
    for _ in range(k):
        n = float("%.3g" % 10 ** rng.uniform(4, 9))
        d = float("%.3g" % 10 ** rng.uniform(6, 11))
        l = E + A_ * n ** -al + B_ * d ** -be + rng.gauss(0, noise)
        pil.append("%s %s %.6f" % ("%.3g" % n, "%.3g" % d, max(0.001, min(20.0, l))))
    plans = []
    for _ in range(p):
        if plans and kind in ("dup", "edge") and rng.random() < 0.3:
            plans.append(rng.choice(plans))
            continue
        plans.append(("%.3g" % 10 ** rng.uniform(5, 11), "%.3g" % 10 ** rng.uniform(7, 12)))
    pn, pd = [float(x) for x in rng.choice(plans)]
    if kind == "none":
        C, U, R, M = 1e12, 1e6, 1, 1e6
    else:
        C = float("%.3g" % (6 * pn * pd * rng.uniform(0.8, 3)))
        U = float("%.3g" % (pd * rng.uniform(0.2, 2)))
        R = rng.randint(1, 8)
        M = float("%.3g" % (16 * pn * rng.uniform(0.7, 4)))
        if kind == "edge":
            # the limit is met with equality only where every order of multiplying gives the same float
            whole = [v for v in plans if exact(*map(float, v))]
            pn, pd = [float(x) for x in rng.choice(whole or plans)]
            C, M = 6 * pn * pd * (1 if whole else 1.01), 16 * pn
            U, R = pd, 1
    out.append("%d %d %s %s" % (k, p, al, be))
    out.append("%s %s %d %s" % (repr(C), repr(U), R, repr(M)))
    out += pil
    out += ["%s %s" % x for x in plans]
print("\n".join(out))
