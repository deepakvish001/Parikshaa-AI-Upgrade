import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
import numpy as np
seed, t, n, kind = A[0], A[1], A[2], A[3]


def fine(X, width):
    X = np.array(X)
    w = np.exp(-((X[:, None] - X[None]) ** 2).sum(2) / (2 * width * width))
    np.fill_diagonal(w, 0)
    d = w.sum(1)
    if d.min() < 2e-6:
        return False
    r = np.sqrt(d)
    e, V = np.linalg.eigh(np.eye(len(X)) - w / r[:, None] / r)
    v = np.abs(V[:, 1])
    return e[1] >= 2e-4 and (len(X) < 3 or e[2] - e[1] >= 2e-3) and v.min() >= 2e-3 * v.max()


def draw(m):
    if kind == "rings":
        X = []
        for i in range(m):
            r = 1 if i < m // 3 else 3
            a = rng.random() * 2 * math.pi
            X.append([r * math.cos(a) + rng.gauss(0, 0.12), r * math.sin(a) + rng.gauss(0, 0.12)])
        rng.shuffle(X)
        return X, rng.choice([0.4, 0.45, 0.5, 0.55, 0.6, 0.65])
    d = rng.randint(1, 4)
    if kind == "blobs":
        p = [rng.uniform(-9, 9) for _ in range(d)]
        q = [v + rng.choice([-1, 1]) * rng.uniform(3, 5) for v in p]
        share = rng.choice([0.2, 0.5, 0.7])
        return [[rng.gauss(v, 1) for v in (p if rng.random() < share else q)] for _ in range(m)], rng.uniform(1, 3)
    scale = rng.choice([1, 5, 40])
    return [[rng.uniform(-scale, scale) for _ in range(d)] for _ in range(m)], scale * rng.uniform(0.4, 1.5)


out = [str(t)]
for _ in range(t):
    m = n if t == 1 else rng.randint(2, n)
    for _ in range(300):
        X, width = draw(m)
        X = [[round(v, 2) + 0.0 for v in row] for row in X]
        width = round(width, 2)
        if fine(X, width):
            break
    else:
        X, width = [[0.0], [1.0]], 1.0
    out.append("%d %d %.2f" % (len(X), len(X[0]), width))
    out += [" ".join("%.2f" % v for v in row) for row in X]
print("\n".join(out))
