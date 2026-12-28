import sys
import numpy as np


def place_rows(places, d):
    """One row of d numbers for each place. This function is right."""
    speed = 100.0 ** (-2 * np.arange(d // 2) / d)
    angle = np.asarray(places, dtype=np.float64)[:, None] * speed
    rows = np.empty((len(angle), d))
    rows[:, 0::2] = np.sin(angle)
    rows[:, 1::2] = np.cos(angle)
    return rows


class Decoder:
    def __init__(self, E, Wq, Wk, Wv):
        self.E, self.Wq, self.Wk, self.Wv = E, Wq, Wk, Wv
        self.K = np.zeros((0, Wk.shape[1]))
        self.V = np.zeros((0, Wv.shape[1]))

    def feed(self, tokens):
        c = len(tokens)
        old = len(self.K)
        self.read = getattr(self, "read", -1) + 1
        X = self.E[tokens] + place_rows(np.arange(self.read, self.read + c), self.E.shape[1])
        Q = X @ self.Wq
        self.K = np.concatenate((self.K, X @ self.Wk))
        self.V = np.concatenate((self.V, X @ self.Wv))
        S = Q @ self.K.T / np.sqrt(Q.shape[1])
        open_ = np.tril(np.ones(S.shape, dtype=bool), k=old)
        S = np.where(open_, S, -np.inf)
        S = np.exp(S - S.max(axis=1, keepdims=True))
        return (S / S.sum(axis=1, keepdims=True)) @ self.V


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
        n, w, d, k, m, c = (int(x) for x in data[at:at + 6])
        at += 6
        sizes = [int(x) for x in data[at:at + c]]
        at += c
        tokens = np.array(data[at:at + n], dtype=np.int64)
        at += n
        E, Wq, Wk, Wv = table(w, d), table(d, k), table(d, k), table(d, m)
        decoder = Decoder(E, Wq, Wk, Wv)
        start = 0
        for size in sizes:
            rows = decoder.feed(tokens[start:start + size].copy())
            start += size
            for row in rows.tolist():
                out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
