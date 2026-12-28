import sys
import numpy as np


def fit(p, q):
    """The least-squares matrix of 4 or more matches; c is above 0 at the first of them."""
    def rescale(points):
        middle = points.mean(axis=0)
        k = np.sqrt(2) / np.sqrt(((points - middle) ** 2).sum(axis=1)).mean()
        return np.array([[k, 0, -k * middle[0]], [0, k, -k * middle[1]], [0, 0, 1]])

    ones = np.ones((len(p), 1))
    A, B = rescale(p), rescale(q)
    a, b = np.hstack((p, ones)) @ A.T, np.hstack((q, ones)) @ B.T
    zero = np.zeros_like(a)
    rows = np.vstack((np.hstack((a, zero, -b[:, :1] * a)), np.hstack((zero, a, -b[:, 1:2] * a))))
    G = np.linalg.eigh(rows.T @ rows)[1][:, 0].reshape(3, 3)
    H = np.linalg.inv(B) @ G @ A
    H = H / np.sqrt((H ** 2).sum())
    return H if H[2] @ np.append(p[0], 1.0) > 0 else -H


def elect_matrix(first, second, samples, limit, flat, miss, asks):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, s, k = [int(x) for x in data[at:at + 3]]
        limit, flat, miss = [float(x) for x in data[at + 3:at + 6]]
        at += 6
        rows = np.array(data[at:at + 4 * n], dtype=np.float64).reshape(n, 4)
        at += 4 * n
        samples = np.array(data[at:at + 4 * s], dtype=np.int64).reshape(s, 4)
        at += 4 * s
        asks = np.array(data[at:at + 2 * k], dtype=np.float64).reshape(k, 2)
        at += 2 * k
        best, looked, before, after, spots = elect_matrix(rows[:, :2].copy(), rows[:, 2:].copy(), samples, limit, flat, miss, asks)
        print(best, looked, before, after)
        for u, v in (np.round(spots, 9) + 0.0).tolist():
            print("%.6f %.6f" % (u, v))


main()
