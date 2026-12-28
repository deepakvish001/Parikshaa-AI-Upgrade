import sys
import numpy as np


def row_effects(X, y, Xv, yv, lam):
    Z = np.hstack([X, np.ones((len(X), 1))])
    Zv = np.hstack([Xv, np.ones((len(Xv), 1))])
    penalty = np.append(np.full(X.shape[1], lam), 0.0)
    A = Z.T @ Z + np.diag(penalty)
    w = np.linalg.solve(A, Z.T @ y)
    late = Zv @ w - yv
    loss = np.mean(late ** 2)
    pull = np.linalg.solve(A, Z.T)
    reach = Zv @ pull
    own = np.sum(Z.T * pull, axis=0)
    miss = (y - Z @ w) / (1 - own) ** 2
    effects = np.mean((late[:, None] - reach * miss) ** 2, axis=0) - loss
    worst = np.flatnonzero(effects <= effects.min() + 0.000001)[0]
    return loss, worst, effects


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
