import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np
seed, t, kind = A[0], A[1], A[2]


def fine(X, weights):
    h = X
    for W in weights:
        z = h @ W
        sd = z.std(axis=0)
        if ((sd > 1e-10) & (sd < 2e-4)).any():
            return False
        s = 1 / np.where(sd < 1e-6, 1.0, sd)
        h = np.maximum((z - z.mean(axis=0)) * s, 0)
    return True


def table(M, whole):
    return [" ".join("%d" % v if whole else "%.4f" % v if kind != "full" else "%.3f" % v for v in row) for row in M.tolist()]


G = np.random.default_rng(seed)
out = [str(t)]
for _ in range(t):
    while True:
        whole = kind in ("whole", "dead")
        if kind == "full":
            n, r, sizes = 8000, 200, [5] + [78] * 8 + [3]
        elif kind == "deep":
            n, r, sizes = 60, 40, [6] + [10] * 11 + [2]
        elif kind == "wide":
            n, r, sizes = 300, 300, [80, 80, 80, 80]
        else:
            n, r = int(G.integers(1 if kind == "single" else 2, 3 if kind == "single" else 9)), int(G.integers(1, 6))
            sizes = [int(v) for v in G.integers(1, 5, size=int(G.integers(2, 5)))]
        d = sizes[0]
        if whole:
            X, fresh = G.integers(-3, 4, size=(n, d)).astype(float), G.integers(-3, 4, size=(r, d)).astype(float)
            weights = [G.integers(-2, 3, size=(a, b)).astype(float) for a, b in zip(sizes, sizes[1:])]
            if kind == "dead":
                for W in weights:
                    W[:, int(G.integers(0, W.shape[1]))] = 0
        else:
            dec = 3 if kind == "full" else 4
            loud = float(G.choice([0.05, 1, 8])) if kind != "full" else 1.0
            X = np.round(G.normal(G.uniform(-2, 2), G.uniform(0.5, 3), size=(n, d)), dec)
            fresh = np.round(G.normal(1, 2, size=(r, d)), dec)
            if kind == "same":
                X[:] = X[0]
                if G.random() < 0.5:
                    X[0, 0] = X[0, 0] + 1.5
            weights = [np.round(G.normal(0, loud, size=(a, b)), dec) for a, b in zip(sizes, sizes[1:])]
        if fine(X, weights):
            break
    out += ["%d %d %d" % (n, r, len(weights)), " ".join(map(str, sizes))]
    out += table(X, whole) + table(fresh, whole)
    for W in weights:
        out += table(W, whole)
print("\n".join(out))
