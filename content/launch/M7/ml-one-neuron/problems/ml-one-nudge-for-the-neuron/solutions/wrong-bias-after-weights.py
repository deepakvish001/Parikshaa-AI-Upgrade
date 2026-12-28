import sys
import numpy as np


def nudge(X, y, w, b, lr):
    z = X @ w + b
    p = 0.5 * (1 + np.tanh(z / 2))
    loss = np.mean((p - y) ** 2)
    back = 2 * (p - y) * p * (1 - p) / len(y)
    slope_w = X.T @ back
    q = 0.5 * (1 + np.tanh((X @ (w - lr * slope_w) + b) / 2))
    slope_b = np.sum(2 * (q - y) * q * (1 - q)) / len(y)
    return w - lr * slope_w, b - lr * slope_b, loss


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lr, b = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        w, b, loss = nudge(rows[:, :d], rows[:, d], w, b, lr)
        print("%.6f %.6f" % (loss, b), " ".join("%.6f" % v for v in w))


main()
