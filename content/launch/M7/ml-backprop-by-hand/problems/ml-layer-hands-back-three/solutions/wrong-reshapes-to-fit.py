import sys
import numpy as np


def hand_back(X, W, G):
    dW = (G.T @ X).reshape(W.shape)
    db = G.sum(axis=0)
    dX = G @ W.T
    return dW, db, dX


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, p, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        parts = []
        for rows, cols in ((n, p), (p, q), (n, q)):
            parts.append(np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols))
            at += rows * cols
        dW, db, dX = (np.asarray(a) for a in hand_back(*parts))
        if dW.shape != (p, q) or db.shape != (q,) or dX.shape != (n, p):
            print("wrong shape")
            continue
        for row in [*dW, db, *dX]:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
