import sys
import numpy as np


def pull_and_push(X, Y, perplexity):
    n = len(X)
    off = ~np.eye(n, dtype=bool)
    D = np.zeros((n, n))
    for column in X.T:
        D += (column[:, None] - column[None, :]) ** 2
    D = D[off].reshape(n, n - 1)
    D = D - D.min(axis=1, keepdims=True)

    def rows(beta):
        e = np.exp(-D * beta[:, None])
        return e / e.sum(axis=1, keepdims=True)

    goal = np.log2(perplexity)
    lo, hi = np.zeros(n), np.full(n, np.inf)
    beta = 1 / D.mean(axis=1)
    for _ in range(110):
        p = rows(beta)
        logs = np.log2(np.where(p > 0, p, 1.0))
        wide = -(p * logs).sum(axis=1) > goal
        lo = np.where(wide, beta, lo)
        hi = np.where(wide, hi, beta)
        beta = np.where(np.isinf(hi), 2 * lo, (lo + np.where(np.isinf(hi), 0, hi)) / 2)
    sigma = np.sqrt(1 / (2 * beta))
    cond = np.zeros((n, n))
    cond[off] = rows(beta).ravel()
    P = (cond + cond.T) / (2 * n)
    W = 1 / (1 + (Y[:, None, 0] - Y[None, :, 0]) ** 2 + (Y[:, None, 1] - Y[None, :, 1]) ** 2)
    np.fill_diagonal(W, 0)
    Q = W / W.sum(axis=1, keepdims=True) / n
    F = (P - Q) * W
    G = 4 * (F.sum(axis=1)[:, None] * Y - F @ Y)
    some = P > 0
    loss = (P[some] * np.log(P[some] / Q[some])).sum()
    return sigma, G, loss


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, perplexity = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        Y = np.array(data[at:at + n * 2], dtype=np.float64).reshape(n, 2)
        at += n * 2
        kept = X.copy(), Y.copy()
        sigma, G, loss = pull_and_push(X, Y, perplexity)
        if not (np.array_equal(X, kept[0]) and np.array_equal(Y, kept[1])):
            print("input changed")
            continue
        print("%.6f" % loss)
        for s, (a, b) in zip(sigma, G):
            print("%.6f %.6f %.6f" % (s, a, b))


main()
