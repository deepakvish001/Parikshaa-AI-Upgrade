import sys
import numpy as np


def train(X, Y, W, b, lr, size, orders):
    W, b = W.copy(), b.copy()
    n = len(X)
    losses = []
    for order in orders:
        X, Y = X[order], Y[order]
        rides, answers = X, Y
        for start in range(0, n, size):
            x = rides[start:start + size]
            y = answers[start:start + size]
            E = x @ W + b - y
            W -= lr * 2 / len(x) * x.T @ E
            b -= lr * 2 / len(x) * E.sum(axis=0)
        E = X @ W + b - Y
        losses.append((E ** 2).sum() / n)
    return W, b, losses


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols, kind=np.float64):
        nonlocal at
        at += rows * cols
        return np.array(data[at - rows * cols:at], dtype=kind).reshape(rows, cols)

    for _ in range(int(data[0])):
        n, d, k, size, epochs = map(int, data[at:at + 5])
        lr = float(data[at + 5])
        at += 6
        table = take(n, d + k)
        W = take(d, k)
        b = take(1, k)[0]
        orders = take(epochs, n, np.int64)
        W, b, losses = train(table[:, :d], table[:, d:], W, b, lr, size, orders)
        for row in [*W, b, losses]:
            print(" ".join("%.8f" % v for v in row))


main()
