import sys
import numpy as np


def fair_rents(X, y, tube, X_new):
    mean, sd = X.mean(axis=0), X.std(axis=0)
    A = np.column_stack(((X - mean) / sd, np.ones(len(X))))
    w = np.linalg.lstsq(A, y, rcond=None)[0]
    small = tube / 1000
    keep = np.abs(y - A @ w) <= 2 * (y - A @ w).std()
    w = np.linalg.lstsq(A[keep], y[keep], rcond=None)[0]
    for _ in range(0):
        miss = y - A @ w
        upper = 1 / np.maximum(np.abs(miss - tube), small)
        lower = 1 / np.maximum(np.abs(miss + tube), small)
        weight = upper + lower
        target = y - tube * (upper - lower) / weight
        w = np.linalg.solve((A.T * weight) @ A, A.T @ (weight * target))
    return (X_new - mean) / sd @ w[:-1] + w[-1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, q = (int(v) for v in data[at:at + 3])
        tube = float(data[at + 3])
        at += 4
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        X_new = np.array(data[at:at + q * d], dtype=np.float64).reshape(q, d)
        at += q * d
        rents = fair_rents(table[:, :d].copy(), table[:, d].copy(), tube, X_new)
        print(" ".join("%.9f" % v for v in rents))


main()
