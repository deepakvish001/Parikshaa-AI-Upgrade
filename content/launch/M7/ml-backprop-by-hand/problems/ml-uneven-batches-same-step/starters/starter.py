import sys
import numpy as np


def step_gradient(X, y, W1, b1, W2, b2, sizes, lam):
    # this program is broken: find out why and repair it
    loss = 0.0
    grads = [np.zeros(p.shape) for p in (W1, b1, W2, b2)]
    start = 0
    for size in sizes:
        A, right = X[start:start + size], y[start:start + size]
        start += size
        rows = np.arange(size)
        counted = right >= 0
        Z = A @ W1 + b1
        H = np.maximum(0, Z)
        S = H @ W2 + b2
        low = S - S.max(axis=1, keepdims=True)
        power = np.exp(low)
        total = power.sum(axis=1, keepdims=True)
        each = np.log(total[:, 0]) - low[rows, right]
        dS = power / total
        dS[rows, right] -= 1
        dS /= counted.sum()
        dZ = (dS @ W2.T) * (Z > 0)
        loss += each[counted].mean() + lam / 2 * ((W1 ** 2).sum() + (W2 ** 2).sum())
        grads[0] += A.T @ dZ + lam * W1
        grads[1] += dZ.sum(axis=0)
        grads[2] += H.T @ dS + lam * W2
        grads[3] += dS.sum(axis=0)
    pieces = len(sizes)
    return loss / pieces, grads[0] / pieces, grads[1] / pieces, grads[2] / pieces, grads[3] / pieces


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, h, k, m = (int(v) for v in data[at:at + 5])
        lam = float(data[at + 5])
        at += 6
        sizes = [int(v) for v in data[at:at + m]]
        at += m
        parts = []
        for shape in ((n, d), (d, h), (h,), (h, k), (k,)):
            size = int(np.prod(shape))
            parts.append(np.array(data[at:at + size], dtype=np.float64).reshape(shape))
            at += size
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        X, W1, b1, W2, b2 = parts
        loss, *grads = step_gradient(X, y, W1, b1, W2, b2, sizes, lam)
        grads = [np.asarray(g) for g in grads]
        if [g.shape for g in grads] != [(d, h), (h,), (h, k), (k,)]:
            print("wrong shape")
            continue
        dW1, db1, dW2, db2 = grads
        for row in [[loss], *dW1, db1, *dW2, db2]:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
