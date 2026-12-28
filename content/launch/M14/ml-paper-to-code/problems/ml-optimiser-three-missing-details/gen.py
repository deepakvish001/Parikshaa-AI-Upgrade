import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np


def paths(steps, lr, b1, b2, eps, wd, a, b, x0):
    raw = np.arange(8)[:, None] & 4 > 0
    inside = np.arange(8)[:, None] & 2 > 0
    dec = np.arange(8)[:, None] & 1 > 0
    x = np.tile(x0, (8, 1))
    m, v = np.zeros_like(x), np.zeros_like(x)
    out = np.empty((steps, 8))
    for k in range(1, steps + 1):
        g = a * (x - b) + np.where(dec, 0, wd * x)
        m = b1 * m + (1 - b1) * g
        v = b2 * v + (1 - b2) * g * g
        top = np.where(raw, m, m / (1 - b1 ** k))
        low = np.where(raw, v, v / (1 - b2 ** k))
        div = np.where(inside, np.sqrt(low + eps), np.sqrt(low) + eps)
        x = x - lr * (top / div + np.where(dec, wd * x, 0))
        out[k - 1] = 0.5 * ((x - b) ** 2 * a).sum(axis=1)
    return out, x


def steady(p, x, q, y):
    """A start moved by 1e-9 moves no loss and no x by more than 1e-7."""
    return (np.abs(p - q) <= 1e-7 * np.maximum(1, np.abs(p))).all() and (np.abs(x - y) <= 1e-7).all()


def show(values):
    return " ".join("%g" % x for x in values)


def case(code, hyper, a, b, x0, seen, asked):
    a_, b_, x_ = np.array(a, float), np.array(b, float), np.array(x0, float)
    last = max(seen[-1], asked[-1])
    path, x = paths(last, *hyper, a_, b_, x_)
    if not np.isfinite(path).all() or not steady(path, x, *paths(last, *hyper, a_, b_, x_ + 1e-9)):
        return None
    told = np.round(path[np.array(seen) - 1, code], 8)
    gap = np.abs(path[np.array(seen) - 1] - told[:, None]).max(axis=0)
    if gap[code] >= 1e-7 or np.delete(gap, code).min() < 0.0011:
        return None
    return [str(len(a)), show(hyper), show(a), show(b), show(x0), " ".join(map(str, [len(seen)] + seen)), " ".join("%.8f" % x for x in told), str(len(asked)), " ".join(map(str, asked))]


def steps_up_to(top, most):
    return sorted(rng.sample(range(1, top + 1), rng.randint(1, min(most, top))))


kind = A[1]
out = []
if kind == "hand":
    lists = [[float(v) for v in str(w).split(",")] for w in A[3:]]
    got = case(int(A[2]), *lists[:4], [int(v) for v in lists[4]], [int(v) for v in lists[5]])
    if got is None:
        raise SystemExit("this run does not decide")
    out = [got]
else:
    t, dmax, top = A[2], A[3], A[4]
    while len(out) < t:
        d = dmax if kind == "full" else rng.randint(1, dmax)
        hyper = [rng.choice([0.01, 0.02, 0.05, 0.1, 0.2]), rng.choice([0.9, 0.8, 0.5, 0.95]), rng.choice([0.9, 0.95, 0.99, 0.999]), rng.choice([0.3, 0.1, 0.03, 0.01]), rng.choice([0.05, 0.1, 0.2, 0.5])]
        if kind == "full":
            hyper[0], hyper[3] = rng.choice([0.01, 0.02]), rng.choice([0.1, 0.3])
        if kind == "nomemory":
            hyper[1] = 0
        a = [round(rng.uniform(0.2, 4), 2) for _ in range(d)]
        b = [round(rng.uniform(-3, 3), 2) for _ in range(d)]
        x0 = [round(rng.uniform(-3, 3), 2) for _ in range(d)]
        if kind == "flat":
            a = [0 if rng.random() < 0.4 else v for v in a]
        if kind == "still":
            x0 = list(b)
        if kind == "full":
            seen, asked = [top // 3, top // 2, top - 40, top - 3], [2, top // 4, top - 1, top]
        elif kind == "one":
            seen, asked = [rng.randint(2, top)], steps_up_to(top, 3)
        else:
            seen, asked = steps_up_to(top, 4), steps_up_to(top, 4)
        got = case(len(out) % 8 if kind != "full" else rng.randint(0, 7), hyper, a, b, x0, seen, asked)
        if got:
            out.append(got)
print("\n".join([str(len(out))] + [row for c in out for row in c]))
