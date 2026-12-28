import sys
import numpy as np


def train(X, y, w, b, lr, epochs, size):
    w = w.copy()
    sum_w = np.zeros_like(w)
    sum_b = 0.0
    seen = 0
    for _ in range(epochs):
        for at in range(0, len(y), size):
            seen += 1
            grad_w = np.zeros_like(w)
            grad_b = 0.0
            rows, prices = X[at:at + size], y[at:at + size]
            error = rows @ w + b - prices
            grad_w += 2 * rows.T @ error / len(prices)
            grad_b += 2 * error.mean()
            sum_w += grad_w
            sum_b += grad_b
            w -= lr * sum_w / seen
            b -= lr * sum_b / seen
    return w, b


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, size, epochs = map(int, data[at:at + 4])
        lr = float(data[at + 4])
        at += 5
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        w = np.array(data[at:at + d], dtype=np.float64)
        b = float(data[at + d])
        at += d + 1
        w, b = train(X, y, w, b, lr, epochs, size)
        print(" ".join("%.6f" % v for v in [*w, b]))


main()
