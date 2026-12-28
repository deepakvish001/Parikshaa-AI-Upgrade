import sys
import numpy as np


def train(X, y, w, lr, mu, steps):
    n = len(y)
    v = np.zeros_like(w)
    spot = w
    for _ in range(steps):
        slope = X.T @ (X @ spot - y) / n
        v = mu * v - lr * slope
        w = w + v
        spot = w + mu * v
    return w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, steps = int(data[at]), int(data[at + 1]), int(data[at + 2])
        lr, mu = float(data[at + 3]), float(data[at + 4])
        at += 5
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        print(" ".join("%.7f" % x for x in train(X, y, w, lr, mu, steps)))


main()
