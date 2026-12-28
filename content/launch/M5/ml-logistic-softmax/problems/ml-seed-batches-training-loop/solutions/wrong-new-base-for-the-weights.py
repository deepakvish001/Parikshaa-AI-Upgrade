import sys
import numpy as np


def train(X, y, order, batch, passes, shift, rate):
    n, d = X.shape
    b, w = 0.0, np.zeros(d)
    losses = np.zeros(passes)
    for e in range(passes):
        turn = np.roll(order, -(e * shift % n))
        for i in range(0, n, batch):
            rows = turn[i:i + batch]
            A = X[rows]
            miss = 1 / (1 + np.exp(-(b + A @ w))) - y[rows]
            b -= rate * miss.sum() / len(rows)
            miss = 1 / (1 + np.exp(-(b + A @ w))) - y[rows]
            w = w - rate * (miss @ A) / len(rows)
        z = b + X @ w
        losses[e] = (np.logaddexp(0, z) - y * z).mean()
    return losses, b, w


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, batch, passes, shift = map(int, data[at:at + 5])
        rate = float(data[at + 5])
        at += 6
        order = np.array(data[at:at + n], dtype=np.int64)
        at += n
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        losses, b, w = train(table[:, :d], table[:, d], order, batch, passes, shift, rate)
        print(" ".join("%.9f" % v for v in losses))
        print(" ".join("%.9f" % v for v in [b, *w]))


main()
