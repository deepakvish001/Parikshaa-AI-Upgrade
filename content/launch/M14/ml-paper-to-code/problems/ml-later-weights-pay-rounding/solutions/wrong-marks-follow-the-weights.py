import sys
import numpy as np


def marks(W, bits):
    lo = np.minimum(W.min(axis=1), 0.0)
    hi = np.maximum(W.max(axis=1), 0.0)
    flat = hi == lo
    s = np.where(flat, 1.0, (hi - lo) / (2 ** bits - 1))
    return s, np.floor(-lo / s + 0.5)


def curvature(X, percent):
    X = X.astype(np.float64)
    H = X.T @ X / len(X)
    dead = np.diag(H) == 0
    H[dead, dead] = 1.0
    lam = percent / 100 * np.diag(H).mean()
    return H + lam * np.eye(len(H)), lam, dead


def compress(W, X, bits, percent):
    s, z = marks(W, bits)
    H, lam, dead = curvature(X, percent)
    w = W.copy()
    w[:, dead] = 0.0
    P = np.linalg.inv(H)
    # Row j of the upper factor is the first row of the inverse of the block from j on, up to one factor.
    U = np.linalg.cholesky((P + P.T) / 2).T
    codes = np.zeros(W.shape, dtype=np.int64)
    Q = np.zeros(W.shape)
    d = W.shape[1]
    for j in range(d):
        s, z = marks(w, bits)
        c = np.clip(np.floor(w[:, j] / s + 0.5) + z, 0, 2 ** bits - 1)
        codes[:, j] = c
        Q[:, j] = s * (c - z)
        gap = w[:, j] - Q[:, j]
        w[:, j + 1:] -= np.outer(gap, U[j, j + 1:] / U[j, j])
    return lam, codes, Q


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        r, d, n, bits, percent = (int(v) for v in data[at:at + 5])
        at += 5
        W = np.array(data[at:at + r * d], dtype=np.float64).reshape(r, d)
        at += r * d
        X = np.array(data[at:at + n * d], dtype=np.int64).reshape(n, d)
        at += n * d
        lam, codes, Q = compress(W.copy(), X.copy(), bits, percent)
        s, z = marks(W.copy(), bits)
        plain = s[:, None] * (np.clip(np.floor(W / s[:, None] + 0.5) + z[:, None], 0, 2 ** bits - 1) - z[:, None])
        errors = [((X @ (W - G).T) ** 2).mean() for G in (plain, Q)]
        out.append("%.8f %.8f %.8f" % (lam, errors[0], errors[1]))
        out += [" ".join(str(int(c)) for c in row) for row in codes]
    print("\n".join(out))


main()
