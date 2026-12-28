import sys
import numpy as np


def thin_pair(W, eps, batch):
    m, n = W.shape
    U, s, Vt = np.linalg.svd(W, full_matrices=False)
    left = np.append(np.cumsum(s[::-1] ** 2)[::-1][1:], 0.0)
    whole = np.sum(s ** 2)
    tail = np.append(np.cumsum(s[::-1])[::-1][1:], 0.0)
    error = tail / s.sum() if whole > 0 else np.zeros(len(s))
    k = int(np.argmax(error <= eps + 1e-9)) + 1
    A = U[:, :k] * s[:k]
    B = Vt[:k]
    pair, thick = k * (m + n), m * n
    thin = pair < thick
    return A, B, thin, batch * (pair if thin else thick)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, eps, batch = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        W = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        A, B, thin, cost = thin_pair(W.copy(), eps, batch)
        norm = np.linalg.norm(W)
        gap = np.linalg.norm(W - A @ B)
        print("%d %d %d %.6f" % (A.shape[1], 1 if thin else 0, cost, gap / norm if norm > 0 else gap))


main()
