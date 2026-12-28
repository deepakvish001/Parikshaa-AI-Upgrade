import sys
import numpy as np


def full_return(X, W1, b1, W2, b2, y):
    n = len(X)
    rows = np.arange(n)
    Z = X @ W1 + b1
    H = np.maximum(0, Z)
    S = H @ W2 + b2
    low = S - S.max(axis=1, keepdims=True)
    power = np.exp(low)
    total = power.sum(axis=1, keepdims=True)
    loss = (np.log(total[:, 0]) - low[rows, y]).mean()
    dS = power / total
    dS[rows, y] -= 1
    dS /= n
    dW2 = H.T @ dS
    db2 = dS.sum(axis=0)
    dH = dS @ W2.T
    dZ = np.maximum(0, dH)
    dW1 = X.T @ dZ
    db1 = dZ.sum(axis=0)
    return loss, dW1, db1, dW2, db2


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, h, k = (int(v) for v in data[at:at + 4])
        at += 4
        parts = []
        for shape in ((n, d), (d, h), (h,), (h, k), (k,)):
            size = int(np.prod(shape))
            parts.append(np.array(data[at:at + size], dtype=np.float64).reshape(shape))
            at += size
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        X, W1, b1, W2, b2 = parts
        loss, *grads = full_return(X, W1, b1, W2, b2, y)
        grads = [np.asarray(g) for g in grads]
        if [g.shape for g in grads] != [(d, h), (h,), (h, k), (k,)]:
            print("wrong shape")
            continue
        dW1, db1, dW2, db2 = grads
        for row in [[loss], *dW1, db1, *dW2, db2]:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
