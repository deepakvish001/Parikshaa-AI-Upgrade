import sys
import numpy as np


def log_shares(Z, y):
    D = Z - Z.max(axis=1, keepdims=True)
    P = np.exp(D) / np.exp(D).sum(axis=1, keepdims=True)
    L = np.where(np.isinf(Z), -np.inf, np.log(P + 1e-12))
    loss = -L[np.arange(len(y)), y].mean()
    return L, loss


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c = int(data[at]), int(data[at + 1])
        at += 2
        Z = np.array(data[at:at + n * c], dtype=np.float64).reshape(n, c)
        at += n * c
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        L, loss = log_shares(Z, y)
        print("%.6f" % loss)
        for row in L:
            print(" ".join("%.6f" % v for v in row))


main()
