import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np
seed, t, size, kind = A[0], A[1], A[2], A[3]
nr = np.random.default_rng(seed)
out = [str(t)]
for _ in range(t):
    if kind in ("full", "bigfull"):
        L, d, V = 25, 16, 1000
        n = size
    elif kind == "slow":
        L, n, d, V = 32, size, 32, 2800
    else:
        L, n, d, V = rng.randint(1, 6), rng.randint(1, size), rng.randint(1, 4), rng.randint(1, 6)
    if kind in ("huge", "bigfull"):
        W = np.round(nr.uniform(-100, 100, (d, V)), 1)
        H = np.round(nr.uniform(-1, 1, (L, n, d)) * rng.choice([0.05, 1, 100]) , 3)
        if kind == "bigfull":
            H = np.round(nr.uniform(-1, 1, (L, n, d)) * np.linspace(0.02, 40, L)[:, None, None], 3)
    elif kind == "flat":
        W = np.round(nr.uniform(-0.5, 0.5, (d, V)), 2)
        H = np.round(nr.uniform(-1, 1, (L, n, d)), 2)
    elif kind == "slow":
        # most tokens grow sure only near the top, some never
        W = np.round(nr.uniform(-2, 2, (d, V)), 1)
        goal = nr.integers(0, V, n)
        grow = nr.uniform(0.17, 0.3, n)
        H = np.stack([W[:, goal].T * (grow * (l + 1) / L)[:, None] for l in range(L)])
        H = np.round(H + nr.normal(0, 0.12, H.shape), 1)
    else:
        W = np.round(nr.uniform(-2, 2, (d, V)), 2)
        goal = nr.integers(0, V, n)
        grow = nr.uniform(0, 1.5 if d > 4 else 2.5, n)
        H = np.stack([W[:, goal].T * (grow * (l + 1) / L)[:, None] for l in range(L)])
        H = np.round(H + nr.normal(0, 0.35 if d > 4 else 0.8, H.shape), 2)
    z = H @ W
    p = 1 / np.exp(z - z.max(axis=2, keepdims=True)).sum(axis=2)
    while True:
        line_at = (rng.randint(850, 950) if kind == "slow" else rng.randint(50, 990)) / 1000
        if np.abs(p - line_at).min() > 2e-7:
            break
    out.append("%d %d %d %d %.3f" % (L, n, d, V, line_at))
    dec = "%.3f" if kind in ("huge", "bigfull") else "%g" if kind == "slow" else "%.2f"
    out += [" ".join(dec % v for v in row) for row in (H.reshape(-1, d) + 0.0)]
    out += [" ".join(("%g" if kind == "slow" else "%.2f") % v for v in row) for row in (W + 0.0)]
print("\n".join(out))
