import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

import numpy as np

seed, t, most, kind = A[0], A[1], A[2], A[3]


def slopes(messages, betas):
    w, q, g = (np.array([x for m in messages for x in m[k]]) for k in range(3))
    first = np.cumsum([0] + [len(m[0]) for m in messages[:-1]])
    own = np.repeat(np.arange(len(messages)), [len(m[0]) for m in messages])
    q, g = q - q[first][own], g - g[first][own]
    out = []
    for b in betas:
        z = w + b * q
        p = np.exp(z - np.maximum.reduceat(z, first)[own])
        p = p / np.add.reduceat(p, first)[own]
        a, c = np.add.reduceat(p * q, first)[own], np.add.reduceat(p * g, first)[own]
        out.append(float((p * (q - a) * (g - c)).sum()) / len(messages))
    return np.array(out)


def fine(messages, top, points):
    """True when the slope is clear at both ends and changes its sign once at most, steeply enough."""
    b = np.linspace(0, top, points)
    s = slopes(messages, b)
    if abs(s[0]) < 1e-4:
        return False
    down = np.flatnonzero(s <= 0)
    if s[0] < 0:
        return bool((s < -1e-8).all())
    if len(down) == 0:
        return s[-1] > 1e-4 and s.min() > 1e-4
    k = int(down[0])
    if (s[k + 1:] > -1e-8).any():
        return False
    if (s[:max(1, k - 2)] < 1e-6).any():
        return False
    lo, hi = b[k - 1], b[k]
    for _ in range(30):
        mid = (lo + hi) / 2
        if slopes(messages, [mid])[0] > 0:
            lo = mid
        else:
            hi = mid
    near = slopes(messages, [max(0.0, lo - 1e-3), lo + 1e-3])
    return near[0] - near[1] > 4e-5


def message(n, mode):
    scale = 10 if mode == "huge" else 1
    offset = rng.choice([-1000000, 1000000]) if mode == "offset" else 0
    if mode == "flat":
        same = rng.random() < 0.5
        q = [0.3] * n if same else [rng.randint(0, 50) / 10 for _ in range(n)]
        g = [rng.randint(-30, 30) / 10 for _ in range(n)] if same else [1000000.1] * n
        return [[round(rng.uniform(-3, 0), 3) for _ in range(n)], q, g]
    w, q, g = [], [], []
    for _ in range(n):
        mark = rng.randint(-20, 60) / 10
        worth = mark * 0.6 + rng.gauss(0, 0.7)
        if rng.random() < 0.3:
            mark = rng.randint(60, 100) / 10
            worth = rng.uniform(-6, 1)
            w.append(rng.uniform(-9, -3) * (8 if mode == "huge" else 1))
        else:
            w.append(rng.uniform(-2, 0))
        q.append(mark * scale)
        g.append(worth + offset)
    up = rng.choice([-600, 690, 0]) if mode == "huge" else rng.choice([0, 0, -3, 4])
    return [[round(x + up, 3) for x in w], [round(x, 1) for x in q], [round(x, 2) for x in g]]


out = [str(t)]
for _ in range(t):
    big = kind in ("full", "many", "fulloffset")
    mode = {"full": "mix", "many": "mix", "fulloffset": "offset"}.get(kind, kind)
    for tries in range(400):
        M = {"full": 30, "many": most // 5, "fulloffset": 400}.get(kind, rng.randint(1, 4))
        top = rng.choice([0.5, 1, 2, 4]) if mode == "huge" else rng.choice([0.5, 2, 5, 10])
        messages = [message(most // M if big else rng.randint(1, max(2, most)), mode) for _ in range(M)]
        if mode == "flat" or fine(messages, top, 40 if big else 120):
            break
    else:
        messages, top = [[[0.0, 0.0], [0.0, 1.0], [0.0, 1.0]]], 2
    out.append("%d %g" % (len(messages), top))
    for w, q, g in messages:
        out += [str(len(w)), " ".join("%g" % x for x in w), " ".join("%g" % x for x in q), " ".join(("%.2f" % x).rstrip("0").rstrip(".") for x in g)]
print("\n".join(out))
