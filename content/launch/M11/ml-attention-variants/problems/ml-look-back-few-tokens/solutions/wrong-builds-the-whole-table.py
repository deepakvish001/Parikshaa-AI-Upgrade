import sys
import numpy as np


def look_back(Q, K, V, w):
    n, d = Q.shape
    if n > 0:
        S = Q @ K.T / np.sqrt(d)
        S[np.arange(n)[:, None] - np.arange(n)[None, :] >= w] = -np.inf
        S[np.triu_indices(n, 1)] = -np.inf
        S = np.exp(S - S.max(axis=1, keepdims=True))
        return (S / S.sum(axis=1, keepdims=True)) @ V
    w = min(w, n)
    scores = np.full((n, w), -np.inf)
    for b in range(w):
        scores[b:, b] = np.einsum("ij,ij->i", Q[b:], K[:n - b])
    scores /= np.sqrt(d)
    scores -= scores.max(axis=1, keepdims=True)
    np.exp(scores, out=scores)
    scores /= scores.sum(axis=1, keepdims=True)
    out = np.zeros(V.shape)
    for b in range(w):
        out[b:] += scores[b:, b:b + 1] * V[:n - b]
    return out


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        part = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        n, d, p, w = (int(x) for x in data[at:at + 4])
        at += 4
        Q = table(n, d)
        K = table(n, d)
        V = table(n, p)
        out = look_back(Q, K, V, w)
        print("\n".join(" ".join("%.6f" % v for v in row) for row in out))


main()
