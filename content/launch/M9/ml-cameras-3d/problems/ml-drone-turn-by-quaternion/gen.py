import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, k, n, kind = A[0], A[1], A[2], A[3], A[4]


def unit(q):
    s = math.sqrt(sum(a * a for a in q))
    return [a / s for a in q]


def times(a, b):
    w, x, y, z = a
    p, q, r, s = b
    return [w * p - x * q - y * r - z * s, w * q + x * p + y * s - z * r, w * r - x * s + y * p + z * q, w * s + x * r - y * q + z * p]


def pick():
    if kind == "quarter":
        q = [1, 0, 0, 0]
        q[rng.randint(1, 3)] = rng.choice([-1, 1])
        return unit(q)
    if kind == "long":
        return unit([1] + [rng.gauss(0, 0.05) for _ in range(3)])
    return unit([rng.gauss(0, 1) for _ in range(4)])


def show(q):
    s = rng.choice([1, 1, rng.uniform(0.2, 9), -rng.uniform(0.2, 9)])
    return " ".join("%.13f" % (a * s) for a in q)


out = [str(t)]
for _ in range(t):
    kk = k if kind in ("full", "long") else rng.randint(1 if kind == "half" else 0, k)
    nn = n if kind in ("full", "long") else rng.randint(1, n)
    while True:
        m = pick()
        qs = [pick() for _ in range(kk)]
        whole = m
        for q in qs[:-1]:
            whole = times(q, whole)
        if kind == "half":
            axis = [0] + [rng.choice([-2, -1, 0, 0, 1, 3]) for _ in range(3)]
            if not any(axis):
                axis[3] = -1
            back = [whole[0], -whole[1], -whole[2], -whole[3]]
            qs[-1] = unit(times(unit(axis), back))
        if qs:
            whole = times(qs[-1], whole)
        whole = unit(whole)
        if all(abs(a) < 1e-11 or abs(a) > 2e-4 for a in whole):
            break
    w, x, y, z = m
    rows = [[1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
            [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
            [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)]]
    out.append("%d %d" % (kk, nn))
    out += [show(q) for q in qs]
    out += [" ".join("%.15f" % a for a in r) for r in rows]
    out += [" ".join("%.2f" % rng.uniform(-100, 100) for _ in range(3)) for _ in range(nn)]
print("\n".join(out))
