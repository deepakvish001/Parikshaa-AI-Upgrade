import sys
import numpy as np


def leave_one_out(X, y, lams):
    n, d = X.shape
    out = np.zeros((len(lams), 2))
    for k, lam in enumerate(lams):
        miss = np.zeros(n)
        for i in range(n):
            rest = np.arange(n) != i
            mid, level = X[rest].mean(axis=0), y[rest].mean()
            C = X[rest] - mid
            w = np.linalg.solve(C.T @ C + lam * np.eye(d), C.T @ (y[rest] - level))
            miss[i] = y[i] - level - (X[i] - mid) @ w
        out[k] = (miss * miss).mean(), np.abs(miss).max()
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, L = (int(v) for v in data[at:at + 3])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        lams = np.array(data[at:at + L], dtype=np.float64)
        at += L
        for mean, worst in leave_one_out(X, y, lams):
            print("%.9f %.9f" % (mean, worst))


main()
