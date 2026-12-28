import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np

seed, t, size, kind = A[0], A[1], A[2], A[3]
g = np.random.default_rng(seed)
out = [str(t)]


def safe(v):
    return np.all(np.abs(v + 0.5 - np.round(v + 0.5)) > 4e-6)


def clear(W, X, bits, percent):
    # Is every number that gets rounded far enough from a half?
    top = 2 ** bits - 1
    lo, hi = np.minimum(W.min(1), 0), np.maximum(W.max(1), 0)
    s = np.where(hi == lo, 1.0, (hi - lo) / top)
    if not safe(-lo / s) or not safe(W / s[:, None]):
        return False
    z = np.floor(-lo / s + 0.5)
    H = X.T @ X / len(X)
    dead = np.diag(H) == 0
    H[dead, dead] = 1.0
    H += percent / 100 * np.diag(H).mean() * np.eye(len(H))
    P = np.linalg.inv(H)
    w = W.copy()
    w[:, dead] = 0
    for j in range(len(H)):
        if not safe(w[:, j] / s):
            return False
        q = s * (np.clip(np.floor(w[:, j] / s + 0.5) + z, 0, top) - z)
        w[:, j:] -= np.outer(w[:, j] - q, P[0] / P[0, 0])
        P = P[1:, 1:] - np.outer(P[1:, 0], P[0, 1:]) / P[0, 0]
    return True


for i in range(t):
    k0 = str(g.choice(["mixed", "dead", "thin", "twins", "zero", "ends"])) if kind == "mix" else kind
    for tries in range(400):
        if kind in ("full", "wide", "long"):
            r, d, n = {"full": (96, 192, 256), "wide": (64, 192, 100), "long": (1, 192, 256)}[kind]
            bits = int(g.integers(3, 5)) if kind != "long" else 8
        else:
            r, d, n = int(g.integers(1, 5)), int(g.integers(1, size + 1)), int(g.integers(1, 2 * size + 1))
            bits = int(g.integers(2, 5))
        percent = int(g.integers(1, 21)) if kind == "mix" else int(g.integers(1, 4))
        if k0 == "thin":
            n = max(1, d // 2)
        f = max(1, d // 3)
        X = g.normal(size=(n, f)) @ g.normal(size=(f, d)) * 12 / f ** 0.5 + g.normal(size=(n, d)) * 5
        X = np.clip(np.round(X), -99, 99)
        if k0 == "twins":
            X[:, 1::2] = X[:, 0::2][:, :d // 2]
        if k0 in ("dead", "wide"):
            X[:, g.random(d) < 0.3] = 0
        W = np.round(g.normal(size=(r, d)) * g.uniform(0.2, 2.5, size=(r, 1)), 3)
        if k0 == "ends":
            W = np.round(np.sign(W) * (0.9 + 0.2 * g.random((r, d))), 3)
        if k0 == "zero":
            W[g.random(r) < 0.5] = 0
        W = np.clip(W, -10, 10) + 0.0
        if clear(W, X, bits, percent):
            break
    else:
        raise SystemExit("no clear case found")
    out.append("%d %d %d %d %d" % (r, d, n, bits, percent))
    out += [" ".join("%.3f" % v for v in row) for row in W]
    out += [" ".join("%d" % v for v in row) for row in X]
print("\n".join(out))
