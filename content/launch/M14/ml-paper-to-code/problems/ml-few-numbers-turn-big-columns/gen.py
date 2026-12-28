import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np

seed, kind, t, top, rtop = A[0], A[1], A[2], A[3], A[4]
npr = np.random.default_rng(seed)


def step(w0, a, b, m, alpha, x, y, mode, lr):
    """The shortest column before and after the step."""
    s = alpha / len(a)
    v = w0 + s * b @ a
    n = np.linalg.norm(v, axis=0)
    g = (x @ (m * v / n).T - y).T @ x / len(x)
    gm = (g * v / n).sum(axis=0)
    h = (g - v / n * gm if mode == "full" else g) * m / n
    ga, gb = s * b.T @ h, s * h @ a.T
    after = np.linalg.norm(w0 + s * (b - lr * gb) @ (a - lr * ga), axis=0)
    return min(n.min(), after.min()), max(abs(ga).max(), abs(gb).max())


out, made = [], 0
while made < t:
    d, k, count = [top if kind == "big" else rng.randint(1, top) for _ in range(3)]
    r = rtop if kind == "big" else rng.randint(1, rtop)
    if kind == "big":
        d, k, count = d - 10 * made, k - 25, count - 17
    if kind == "onerow":
        d = 1
    if kind == "onecol":
        k = 1
    alpha, lr, mode = rng.choice([1, 2, 4, 8, 16]), rng.choice([0.001, 0.01, 0.05]), ("full", "frozen")[made % 2]
    if kind == "big":
        alpha, lr = 4, 0.001
    size = 2.0 if kind != "big" else 0.5
    form = 2
    w0, a, b = [np.round(npr.normal(0, q, s), form) for q, s in ((size, (d, k)), (0.5, (r, k)), (0.3, (d, r)))]
    if kind == "zero":
        b = b * 0
    n = np.linalg.norm(w0, axis=0)
    m = np.round(n * npr.uniform(0.6, 1.6, k) + 0.1, form)
    if kind == "sign":
        m = m * npr.choice([-1, 1], k)
    if kind == "zerom":
        m = m * npr.choice([0, 1], k)
    x = np.round(npr.normal(0, 1, (count, k)), form)
    y = np.round(np.clip(x @ w0.T + npr.normal(0, 2, (count, d)), -20, 20), 1)
    if kind == "sameinput":
        x[:] = x[0]
    m = np.clip(m, -20, 20)
    w0 = np.clip(w0, -20, 20)
    short, steep = step(w0, a, b, m, alpha, x, y, mode, lr)
    if short < 0.3 or lr * steep > 1.5:
        continue
    made += 1
    out.append("%d %d %d %d %g %g %s" % (d, k, r, count, alpha, lr, mode))
    for block in (w0, a, b, m[None], x, y):
        out += [" ".join("%g" % (v + 0) for v in row) for row in block.tolist()]
print("\n".join([str(t)] + out))
