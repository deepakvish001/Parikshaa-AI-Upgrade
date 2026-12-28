import sys
import numpy as np


def feature(x):
    return np.where(x > 0, x + 1, np.exp(np.minimum(x, 0)))


def recall(x, M, z):
    if not z.any():
        return np.zeros((len(x), M.shape[1]))
    f = feature(x)
    return f @ M / (f @ z)[:, None]


def local(Q, K, V):
    S = Q @ K.T / np.sqrt(Q.shape[1])
    S = np.where(np.tri(len(Q), dtype=bool), S, -np.inf)
    W = np.exp(S - S.max(axis=1, keepdims=True))
    return W @ V / W.sum(axis=1, keepdims=True)


def infini(Q, K, V, beta, L):
    H, n, d = Q.shape
    sizes = np.zeros((H, (n + L - 1) // L))
    last = np.zeros((H, d))
    A = np.zeros(V.shape)
    for h in range(H):
        M = np.zeros((d, V.shape[2]))
        z = np.zeros(d)
        g = 1 / (1 + np.exp(-beta[h]))
        for s, a in enumerate(range(0, n, L)):
            q, k, v = Q[h, a:a + L], K[h, a:a + L], V[h, a:a + L]
            A[h, a:a + L] = g * recall(q, M, z) + (1 - g) * local(q, k, v) if s else local(q, k, v)
            change = feature(k).T @ (v - recall(k, M, z))
            sizes[h, s] = np.sqrt((change * change).sum())
            M = M + change
            z = z + feature(k).sum(axis=0)
        last[h] = z
    return sizes, last, A


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        H, n, d, m, L = [int(v) for v in rows[at].split()]
        beta = np.array(rows[at + 1].split(), dtype=np.float64)
        data = np.array([row.split() for row in rows[at + 2:at + 2 + H * n]], dtype=np.float64).reshape(H, n, 2 * d + m)
        at += 2 + H * n
        sizes, last, A = infini(data[:, :, :d], data[:, :, d:2 * d], data[:, :, 2 * d:], beta, L)
        for h in range(H):
            for row in [sizes[h], last[h]] + list(A[h]):
                print(" ".join("%.8f" % x for x in row))


main()
