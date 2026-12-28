import sys
import numpy as np


def marks(W, bits):
    return np.ones(len(W)), np.zeros(len(W))


def curvature(X, percent):
    d = X.shape[1]
    return np.eye(d), 0.0, np.zeros(d, dtype=bool)


def compress(W, X, bits, percent):
    return 0.0, np.zeros(W.shape, dtype=np.int64), np.zeros(W.shape)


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
