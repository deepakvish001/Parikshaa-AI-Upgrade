import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np

seed, t, n, d, K, kind = A[0], A[1], A[2], A[3], A[4], A[5]
rs = np.random.default_rng(seed)


def clear(X, g, k, ridge):
    a, m = ridge * np.eye(X.shape[1]), X.mean(axis=0)
    b = np.zeros_like(a)
    for c in range(k):
        mine = X[g == c]
        mu = mine.mean(axis=0)
        a += (mine - mu).T @ (mine - mu)
        b += len(mine) * np.outer(mu - m, mu - m)
    li = np.linalg.inv(np.linalg.cholesky(a))
    e, v = np.linalg.eigh(li @ b @ li.T)
    if e[-1] < 1e-3 or (len(e) > 1 and e[-2] > 0.88 * e[-1]):
        return False
    w = li.T @ v[:, -1]
    hi, lo = abs(w.max()), abs(w.min())
    return w.max() <= 0 or w.min() >= 0 or abs(hi - lo) > 0.002 * max(hi, lo)


def case():
    full = kind in ("full", "wide")
    k = K if full else int(rs.integers(2, K + 1))
    dd = d if full else int(rs.integers(1, d + 1))
    a = n if full else k + int(rs.integers(0, n))
    if kind == "short":
        a = k + int(rs.integers(0, 3))
    p = np.ones(k)
    if kind in ("uneven", "wide"):
        p[0] = 12.0
    g = np.concatenate((np.arange(k), rs.choice(k, a - k, p=p / p.sum())))
    rs.shuffle(g)
    unit = np.array([rs.choice([0.2, 1, 20]) for _ in range(dd)]) if kind == "scale" else np.ones(dd)
    mix = np.eye(dd) + np.tril(rs.uniform(-0.9, 0.9, (dd, dd)), -1) * (np.subtract.outer(np.arange(dd), np.arange(dd)) < 3)
    c = rs.normal(size=(k, dd)) * (3 if kind != "wide" else 0.6)
    z = rs.normal(size=(a, dd)) * np.where(np.arange(dd) == 0, 4.0, 1.0)
    X = (c[g] + z @ mix.T) * unit
    X = np.clip(np.round(X, 0 if kind == "whole" else 3), -1000, 1000)
    ridge = str(rs.choice(["0.5", "1", "10"])) if kind == "short" else str(rs.choice(["0.01", "0.1", "1"]))
    return X, g, k, ridge


out = [str(t)]
for _ in range(t):
    for _ in range(200):
        X, g, k, ridge = case()
        if clear(X, g, k, float(ridge)):
            break
    else:
        raise SystemExit("no clear case found")
    out.append("%d %d %d %s" % (X.shape[0], X.shape[1], k, ridge))
    out += [" ".join("%g" % v for v in r) for r in X.tolist()]
    out.append(" ".join(map(str, g.tolist())))
print("\n".join(out))
