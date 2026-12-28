import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np

seed, t, n, kind = A[0], A[1], A[2], A[3]
g = np.random.default_rng(seed)
out = [str(t)]


def clear(D):
    """Whether the eigenvalues in use are clearly apart from all others."""
    A2 = D ** 2
    r = A2.mean(axis=1, keepdims=True)
    v = np.linalg.eigvalsh(-0.5 * (A2 - r - r.T + A2.mean()))[::-1]
    v = np.append(v, [-1e9, -1e9])
    if v[0] < 1e-8:
        return True
    if v[0] < 1e-2 or v[0] - v[1] < 0.02 * v[0]:
        return False
    return abs(v[1]) < 1e-8 or v[1] < -1e-2 or (v[1] > 1e-2 and v[1] - v[2] > 0.02 * v[0])


for _ in range(t):
    while True:
        m = n if kind == "full" else rng.randint(1, n)
        if kind == "line":
            p = np.zeros((m, 2))
            p[:, 0] = g.integers(0, 90, m)
            D = np.abs(p[:, None, 0] - p[None, :, 0])
        elif kind == "grid":
            p = g.integers(0, 5, (m, 2)) * np.array([4, 3])
            D = np.hypot(p[:, None, 0] - p[None, :, 0], p[:, None, 1] - p[None, :, 1])
        elif kind == "any":
            D = np.triu(g.integers(1, 30, (m, m)), 1).astype(float)
            D = D + D.T
        else:
            p = g.random((m, 2)) * np.array([80, 45])
            D = np.hypot(p[:, None, 0] - p[None, :, 0], p[:, None, 1] - p[None, :, 1])
            if kind == "current":
                D = D * (1 + 0.2 * np.abs(np.subtract.outer(np.arange(m), np.arange(m)) % 3 == 1))
                D = np.minimum((D + D.T) / 2, 100)
        D = np.round(D, 2)
        if clear(D):
            break
    out.append(str(m))
    out += [" ".join("%g" % x for x in row) for row in D.tolist()]
print("\n".join(out))
