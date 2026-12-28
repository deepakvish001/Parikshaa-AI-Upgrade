import sys
import numpy as np


def train(X, y, w, b, lr, beta, steps):
    x = (X.astype(np.float64) - 128) / 128
    v, u = np.zeros_like(w), 0.0
    w = w.astype(np.float64)
    losses = []
    for _ in range(steps):
        e = x @ w + b - y
        losses.append(np.mean(e ** 2))
        v[:] = beta * v - lr * 2 * (x.T @ e) / len(y)
        u = beta * u - lr * 2 * np.mean(e)
        w += v
        b += u
    return w, b, losses


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, steps = map(int, data[at:at + 3])
        lr, beta, b = map(float, data[at + 3:at + 6])
        at += 6
        w = np.array(data[at:at + d], dtype=np.int64)
        at += d
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        w, b, losses = train(table[:, :d].astype(np.uint8), table[:, d], w, b, lr, beta, steps)
        for row in (w, [b], losses):
            print(" ".join("%.8f" % v for v in row))


main()
