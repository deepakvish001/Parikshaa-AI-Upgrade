import sys
import numpy as np


def fit(Z, y, P):
    return np.linalg.solve(Z.T @ Z + P, Z.T @ y)


def row_effects(X, y, Xv, yv, lam):
    Z = np.hstack([X, np.ones((len(X), 1))])
    Zv = np.hstack([Xv, np.ones((len(Xv), 1))])
    P = np.diag(np.append(np.full(X.shape[1], lam), 0.0))
    loss = np.mean((Zv @ fit(Z, y, P) - yv) ** 2)
    e = np.array([np.mean((Zv @ fit(np.delete(Z, i, 0), np.delete(y, i), P) - yv) ** 2) - loss for i in range(len(X))])
    return loss, np.flatnonzero(e <= e.min() + 0.000001)[0], e


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, m, d = (int(z) for z in data[at:at + 3])
        lam = data[at + 3]
        at += 4
        table = data[at:at + (n + m) * (d + 1)].reshape(n + m, d + 1)
        at += (n + m) * (d + 1)
        loss, worst, effects = row_effects(table[:n, :d], table[:n, d], table[n:, :d], table[n:, d], lam)
        print("%.8f %d" % (loss, worst))
        print(" ".join("%.8f" % e for e in effects))


main()
