import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

import numpy as np


def curves(y, rows, w):
    s, new, good = np.zeros(len(w)), 1 - w, ~np.isnan(y)
    count, want, kept = np.cumsum(good), {k: i for i, k in enumerate(rows)}, np.empty((len(rows), len(w)))
    for k in range(1, max(rows) + 1):
        if good[k - 1]:
            s *= w
            s += new * y[k - 1]
        if k in want:
            kept[want[k]] = s
    fade = w[None, :] ** count[np.array(rows) - 1][:, None]
    return np.stack([kept, kept / (1 - fade), kept + fade * y[0]])


W = np.arange(100, 1000) / 1000


def case(text, start, code, steps, asked):
    y = np.array(text, dtype=float)
    c = curves(y, steps, W)
    told = np.round(c[start, :, code - 100], 3)
    gap = np.abs(c - told[None, :, None]).max(axis=1)
    mine = gap[start, code - 100]
    gap[start, code - 100] = 9
    if mine > 0.0005 + 1e-9 or gap.min() < 0.0011:
        return None
    return ["%d %d %d" % (len(text), len(steps), len(asked)), " ".join(text), " ".join(map(str, steps)), " ".join("%.3f" % v for v in told), " ".join(map(str, asked))]


def pick(n, most, first):
    some = set(rng.sample(range(1, n + 1), rng.randint(1, min(most, n))))
    return sorted(some | ({rng.randint(1, min(3, n))} if first else set()))


kind, t, top = A[1], A[2], A[3]
out = []
while len(out) < t:
    n = top if kind in ("full", "late") else rng.randint(min(4, top), top)
    level, fall, wild = rng.uniform(5, 60), rng.uniform(1, 40), rng.uniform(2, 15)
    if kind == "minus":
        level = -level
    lost = {"clean": 0, "gaps": 0.45, "minus": 0.1}.get(kind, 0.12)
    y = [level + fall * math.exp(-4 * k / n) + rng.gauss(0, wild) for k in range(n)]
    if kind == "zerofirst":
        y[0] = 0
    text = ["nan" if k and rng.random() < lost else "%.3f" % min(1000, max(-1000, v)) for k, v in enumerate(y)]
    start = len(out) % 3 if kind != "zerofirst" else 1
    code = rng.randint(100, 999)
    if kind in ("slow", "full", "late"):
        code = rng.randint(960, 999)
    if kind == "quick":
        code = rng.randint(100, 250)
    steps = pick(n, 6, True)
    if kind == "late":
        start, code = 1, rng.randint(997, 999)
        steps = [n // 20, n // 10, n // 6]
    elif kind == "full":
        steps = sorted({2, 9, 70, n // 50, n // 3, n - 1})
    asked = sorted({1, n // 2, n}) if kind in ("full", "late") else pick(n, 5, False)
    got = case(text, start, code, steps, asked)
    if got:
        out.append(got)
print("\n".join([str(len(out))] + [row for c in out for row in c]))
