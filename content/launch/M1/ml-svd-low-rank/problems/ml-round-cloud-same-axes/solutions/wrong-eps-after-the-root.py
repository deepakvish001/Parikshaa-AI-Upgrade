import sys
import numpy as np


def even_out(X, Z, eps):
    mu = X.mean(axis=0)
    centred = X - mu
    M = centred.T @ centred / len(X) + eps * np.eye(X.shape[1])
    lam, V = np.linalg.eigh(M)
    turned = ((Z - mu) @ V) / (np.sqrt(np.maximum(lam - eps, 0.0)) + eps)
    return turned @ V.T


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        eps = float(data[at + 3])
        at += 4
        rows = np.array(data[at:at + (n + q) * d], dtype=np.float64).reshape(n + q, d)
        at += (n + q) * d
        result = even_out(rows[:n].copy(), rows[n:].copy(), eps)
        for row in np.round(np.asarray(result, dtype=np.float64), 6) + 0.0:
            out.append(" ".join("%.6f" % v for v in row))
    print("\n".join(out))


main()
