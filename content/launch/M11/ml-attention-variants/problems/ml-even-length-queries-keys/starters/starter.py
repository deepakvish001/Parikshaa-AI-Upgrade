import sys
import numpy as np


def even_attention(Q, K, V, g, eps):
    # this program is broken: repair it
    H = len(g)
    n, m = Q.shape[0], K.shape[0]
    Q = Q / np.linalg.norm(Q, axis=1, keepdims=True)
    K = K / np.linalg.norm(K, axis=1, keepdims=True)
    q = Q.reshape(n, H, -1).transpose(1, 0, 2)
    k = K.reshape(m, H, -1).transpose(1, 0, 2)
    v = V.reshape(m, H, -1).transpose(1, 0, 2)
    scores = g[:, None, None] * (q @ k.transpose(0, 2, 1))
    scores = scores - scores.max(axis=2, keepdims=True)
    weights = np.exp(scores)
    weights = weights / weights.sum(axis=2, keepdims=True)
    return (weights @ v).transpose(1, 0, 2).reshape(n, -1)


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        part = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        n, m, H, s, p = (int(x) for x in data[at:at + 5])
        eps = float(data[at + 5])
        at += 6
        g = table(1, H)[0]
        Q = table(n, H * s)
        K = table(m, H * s)
        V = table(m, H * p)
        for row in even_attention(Q, K, V, g, eps):
            print(" ".join("%.6f" % v for v in row))


main()
