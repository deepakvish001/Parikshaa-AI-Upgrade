import sys
import numpy as np


def sort_parcels(old, typed, new):
    mean, size = old.mean(axis=0), old.std(axis=0) + 1e-9
    X, Z = (old - mean) / size, (new - mean) / size
    near = [np.argsort(((X - z) ** 2).sum(axis=1), kind="stable")[:15] for z in Z]
    return np.array([np.bincount(typed[i], minlength=3).argmax() for i in near])
    n, d = X.shape
    belong = np.eye(3)[typed]
    table = np.full((3, 3), 0.15) + 0.55 * np.eye(3)

    def score(A):
        out = np.empty((len(A), 3))
        for c in range(3):
            gap = A - mids[c]
            out[:, c] = np.log(share[c]) - 0.5 * np.sum((gap @ form) * gap, axis=1)
        return out

    for _ in range(60):
        weight = belong.sum(axis=0) + 1e-9
        mids, share = belong.T @ X / weight[:, None], weight / n
        spread = 1e-3 * np.eye(d)
        for c in range(3):
            gap = X - mids[c]
            spread += (belong[:, c, None] * gap).T @ gap / n
        form = np.linalg.inv(spread)
        logs = score(X) + np.log(table[:, typed]).T
        belong = np.exp(logs - logs.max(axis=1, keepdims=True))
        belong /= belong.sum(axis=1, keepdims=True)
        table = np.stack([belong[typed == b].sum(axis=0) for b in range(3)], axis=1) + 1.0
        table /= table.sum(axis=1, keepdims=True)
    return score(Z).argmax(axis=1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, d = (int(x) for x in data[at + 2:at + 5])
        at += 5
        block = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        new = np.array(data[at:at + q * d], dtype=np.float64).reshape(q, d)
        at += q * d
        got = sort_parcels(block[:, :d], block[:, d].astype(np.int64), new)
        print(" ".join(str(int(x)) for x in got))


main()
