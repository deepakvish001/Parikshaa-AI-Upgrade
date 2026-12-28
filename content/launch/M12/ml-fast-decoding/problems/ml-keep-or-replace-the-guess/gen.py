import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np
seed, t, size, kind = A[0], A[1], A[2], A[3]
nr = np.random.default_rng(seed)
out = [str(t)]
SHAPES = {"many": (3300, 5, 5), "wide": (40, 2, 1000), "deep": (780, 8, 15), "low": (1300, 4, 17)}
for _ in range(t):
    if kind in SHAPES:
        B, k, V = SHAPES[kind]
        B = min(B, size)
    else:
        B, k, V = rng.randint(1, 4), rng.randint(1, 5), rng.randint(1, size)
    out.append("%d %d %d" % (B, k, V))
    for _ in range(B):
        top = 1000 if kind in ("many", "wide", "low") else rng.choice([2, 5, 20])
        Q = nr.integers(0, top + 1, (k, V))
        if kind in ("near", "deep", "many"):
            P = np.vstack([Q, nr.integers(0, top + 1, (1, V))])
            P = np.clip(P + nr.integers(-1, 2, P.shape) * max(1, top // 6), 0, 1000)
        else:
            P = nr.integers(0, top + 1, (k + 1, V))
        if kind == "holes":
            P = P * (nr.random(P.shape) < 0.5)
            Q = Q * (nr.random(Q.shape) < 0.5)
        for M in (P, Q):
            for row in M:
                if row.sum() == 0:
                    row[rng.randrange(V)] = 1
        if kind == "sums" and top <= 20:
            P = P * nr.integers(1, 30, (k + 1, 1))
        p, q = P / P.sum(axis=1, keepdims=True), Q / Q.sum(axis=1, keepdims=True)
        guess, us, kept = [], [], None
        for i in range(k):
            x = int(rng.choices(range(V), weights=Q[i].tolist())[0])
            ratio = p[i, x] / q[i, x]
            while True:
                w = rng.randrange(10000) / 10000
                if kind == "low":
                    w = w / 2 // 0.0001 / 10000
                if abs(w - ratio) > 2e-9:
                    break
            guess.append(x)
            us.append(w)
            if kept is None and w >= ratio:
                kept = i
        left = p[k] if kept is None else np.maximum(p[kept] - q[kept], 0)
        run = np.cumsum(left / left.sum())
        while True:
            r = 0.0 if rng.random() < 0.15 else rng.randrange(1, 10000) / 10000
            if r == 0 or np.abs(run - r).min() > 2e-9:
                break
        out += [" ".join(map(str, row)) for row in P.tolist() + Q.tolist()]
        out += [" ".join(map(str, guess)), " ".join("%.4f" % w for w in us), "%.4f" % r]
print("\n".join(out))
