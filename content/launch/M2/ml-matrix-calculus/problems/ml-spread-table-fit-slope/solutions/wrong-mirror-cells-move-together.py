import sys
import numpy as np


def fit_and_slope(X, mu, S):
    n, d = X.shape
    Z = X - mu
    P = np.linalg.inv(S)
    logdet = np.linalg.slogdet(S)[1]
    Y = np.linalg.solve(S, Z.T).T
    fit = -0.5 * (d * np.log(2 * np.pi) + logdet + np.sum(Z * Y) / n)
    G = 0.5 * (Y.T @ Y / n - P)
    return fit, 2 * G - np.diag(np.diag(G))


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        mu = table(1, d)[0]
        X = table(n, d)
        fit, G = fit_and_slope(X, mu, table(d, d))
        print("%.9f" % fit)
        for row in G:
            print(" ".join("%.9f" % v for v in row))


main()
