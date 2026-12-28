import sys
import numpy as np


def chat_surprise(P, words, lengths):
    V = P.shape[0] - 1
    ends = np.cumsum(lengths)
    before = np.insert(words, ends - lengths, V)
    after = np.insert(words, ends, V)
    p = P[before, after]
    if (p == 0).any():
        return np.inf, np.inf
    each = np.add.reduceat(-np.log2(p), ends - lengths + np.arange(len(lengths)))
    H = (each / (lengths + 1)).mean()
    return H, 2.0 ** H


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, n = int(data[at]), int(data[at + 1])
        at += 2
        size = (V + 1) * (V + 1)
        P = np.array(data[at:at + size], dtype=np.float64).reshape(V + 1, V + 1)
        at += size
        lengths, words = [], []
        for _ in range(n):
            m = int(data[at])
            lengths.append(m)
            words += data[at + 1:at + 1 + m]
            at += 1 + m
        H, perplexity = chat_surprise(P, np.array(words, dtype=np.int64), np.array(lengths, dtype=np.int64))
        print("%.6f %.6f" % (H + 0.0, perplexity))


main()
