import sys
import numpy as np


def lighten(W, keep, r, X):
    m, n = W.shape
    size = np.abs(W)
    stays = np.zeros((m, n), dtype=bool)
    order = np.argsort(-size, axis=1, kind="stable")
    np.put_along_axis(stays, order[:, :r], True, axis=1)
    rest = np.where(stays, -1.0, size).ravel()
    more = np.argsort(rest, kind="stable")[::-1][:keep - m * r]
    stays.reshape(-1)[more] = True
    new = np.where(stays, W, 0.0)
    gap = X @ (W - new).T
    return new, (m * n - keep) * len(X), float(np.mean(gap ** 2))


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, b, keep, r = (int(v) for v in data[at:at + 5])
        at += 5
        W = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        X = np.array(data[at:at + b * n], dtype=np.float64).reshape(b, n)
        at += b * n
        new, saved, loss = lighten(W, keep, r, X)
        out.append("%d %.6f" % (saved, loss))
        for row in new.tolist():
            out.append(" ".join("%g" % v for v in row))
    print("\n".join(out))


main()
