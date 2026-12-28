import sys
import numpy as np


def best_line(X, group, K, ridge):
    n, d = X.shape
    size = np.bincount(group, minlength=K)
    centre = np.zeros((K, d))
    np.add.at(centre, group, X)
    centre /= size[:, None]
    R = X - centre[group]
    A = R.T @ R + ridge * np.eye(d)
    G = centre - X.mean(axis=0)
    B = (G * size[:, None]).T @ G
    L = np.linalg.cholesky(A)
    M = np.linalg.solve(L, np.linalg.solve(L, B).T)
    values, vectors = np.linalg.eigh((M + M.T) / 2)
    w = np.linalg.eigh(np.linalg.solve(A, B))[1][:, -1]
    w = w / np.linalg.norm(w)
    if w[np.argmax(np.abs(w))] < 0:
        w = -w
    return w, (w @ B @ w) / (w @ A @ w), centre @ w


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, K = (int(x) for x in data[at:at + 3])
        ridge = float(data[at + 3])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        group = np.array(data[at:at + n], dtype=np.int64)
        at += n
        w, ratio, shadows = best_line(X, group, K, ridge)
        out.append(" ".join("%.6f" % v for v in w))
        out.append("%.6f" % ratio)
        out.append(" ".join("%.6f" % v for v in shadows))
    print("\n".join(out))


main()
