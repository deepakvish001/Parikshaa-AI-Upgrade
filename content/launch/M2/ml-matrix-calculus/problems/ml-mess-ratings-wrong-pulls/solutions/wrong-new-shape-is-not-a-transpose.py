import sys
import numpy as np


def loss_and_pulls(X, M, U, V, lam):
    miss = M * (U @ V.T - X)
    rated = max(M.sum(), 1)
    loss = np.sum(miss ** 2) / rated + lam * (np.sum(U ** 2) + np.sum(V ** 2))
    GU = 2 * miss @ V / rated + 2 * lam * U
    GV = 2 * miss.reshape(len(V), len(U)) @ U / rated + 2 * lam * V
    return loss, GU, GV


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out
    for _ in range(int(data[0])):
        n, m, k = (int(v) for v in data[at:at + 3])
        lam = float(data[at + 3])
        at += 4
        X, M = table(n, m), table(n, m)
        U = table(n, k)
        loss, GU, GV = loss_and_pulls(X, M, U, table(m, k), lam)
        print("%.9f" % loss)
        for row in GU:
            print(" ".join("%.9f" % v for v in row))
        for row in GV:
            print(" ".join("%.9f" % v for v in row))


main()
