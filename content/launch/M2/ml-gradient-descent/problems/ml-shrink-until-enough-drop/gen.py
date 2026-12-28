import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np

seed, t, n, p, kind = A[0], A[1], A[2], A[3], A[4]
nr = np.random.default_rng(seed)
out = [str(t)]


def safe(X, y, W, s0, q, c, most):
    R = X @ W.T - y[:, None]
    G = X.T @ (R / np.sqrt(1 + R * R)) / len(y)
    now = (np.sqrt(1 + R * R) - 1).mean(axis=0)
    size = (G * G).sum(axis=0)
    ok = (size == 0) | (size > 1e-6)
    waiting = size > 0
    s = s0
    for _ in range(most + 1):
        T = R - s * (X @ G)
        gain = now - c * s * size - (np.sqrt(1 + T * T) - 1).mean(axis=0)
        ok &= ~waiting | (np.abs(gain) > 1e-8)
        waiting &= gain < 0
        s *= q
    return ok


for _ in range(t):
    while True:
        a = n if kind == "full" else rng.randint(1, n)
        d = 5 if kind == "full" else rng.randint(1, 4)
        b = p if kind == "full" else rng.randint(1, p)
        s0 = rng.choice([0.5, 1, 4, 20, 1000 if kind == "many" else 8])
        q = rng.choice([0.5, 0.3, 0.8, 0.9 if kind == "many" else 0.6])
        if kind == "full":
            s0, q = 1000, 0.9
        c = rng.choice([0.01, 0.1, 0.3, 0.5, 0.9 if kind == "strict" else 0.4])
        most = 60 if kind in ("full", "many") else rng.randint(0, 2) if kind == "short" else rng.randint(6, 20)
        X = np.round(nr.uniform(-3, 3, (a, d)), 2)
        if kind == "steep":
            X[:, 0] = np.round(nr.uniform(-10, 10, a), 1)
        W = np.round(nr.uniform(-5, 5, (b, d)), 2)
        if kind == "exact":
            X, W = np.round(X), np.round(W / 2)
            y = X @ W[0]
            if np.abs(y).max() > 10:
                continue
        else:
            y = np.round(nr.uniform(-10, 10, a), 2)
        W = W[safe(X, y, W, s0, q, c, most)]
        if len(W):
            break
    out.append("%d %d %d %g %g %g %d" % (a, d, len(W), s0, q, c, most))
    out += [" ".join("%g" % v for v in list(X[i]) + [y[i]]) for i in range(a)]
    out += [" ".join("%g" % v for v in row) for row in W]
print("\n".join(out))
