import sys
import numpy as np


def old_tokens(head):
    return hasattr(head, "X")


class CachedHead:
    def __init__(self, Wq, Wk, Wv):
        self.Wq, self.Wk, self.Wv = Wq, Wk, Wv
        self.K = np.zeros((0, Wk.shape[1]))
        self.V = np.zeros((0, Wv.shape[1]))

    def feed(self, X):
        new = len(X)
        self.K = np.concatenate((self.K, X @ self.Wk))
        self.V = np.concatenate((self.V, X @ self.Wv))
        self.X = np.concatenate((self.X, X)) if old_tokens(self) else X
        X = self.X
        old, c = 0, len(X)
        Q = X @ self.Wq
        S = Q @ self.K.T / np.sqrt(Q.shape[1])
        if c > 1:
            S[~np.tri(c, old + c, old, dtype=bool)] = -np.inf
        S = np.exp(S - S.max(axis=1, keepdims=True))
        return ((S / S.sum(axis=1, keepdims=True)) @ self.V)[-new:]


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []

    def table(rows, cols):
        nonlocal at
        got = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return got

    for _ in range(int(data[0])):
        n, d, k, m, c = (int(x) for x in data[at:at + 5])
        at += 5
        sizes = [int(x) for x in data[at:at + c]]
        at += c
        Wq, Wk, Wv = table(d, k), table(d, k), table(d, m)
        X = table(n, d)
        head = CachedHead(Wq, Wk, Wv)
        start = 0
        for size in sizes:
            rows = head.feed(X[start:start + size].copy())
            start += size
            for row in rows.tolist():
                out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
