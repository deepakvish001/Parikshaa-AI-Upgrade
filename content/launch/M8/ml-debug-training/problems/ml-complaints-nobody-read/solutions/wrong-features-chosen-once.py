import sys
import numpy as np


class Dice:
    def __init__(self, seed):
        self.state = seed

    def draw(self, k):
        out = np.empty(k)
        for i in range(k):
            self.state = (1103515245 * self.state + 12345) % 2 ** 31
            out[i] = self.state / 2 ** 31
        return out


def sigmoid(z):
    return 1 / (1 + np.exp(-np.clip(z, -700, 700)))


def train(X, y, w, b, lr, rate, size, steps, seed):
    n, d = X.shape
    w = w.copy()
    picked = np.zeros(n, dtype=np.int64)
    dice = Dice(seed)
    for step in range(steps):
        rows = (dice.draw(size) * n).astype(np.int64)
        keep = dice.draw(d) >= rate if step == 0 else keep
        picked += np.bincount(rows, minlength=n)
        x = X[rows] * keep / (1 - rate)
        gap = sigmoid(x @ w + b) - y[rows]
        w -= lr / size * x.T @ gap
        b -= lr / size * gap.sum()
    return w, b, picked


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, size, steps, seed = map(int, data[at:at + 5])
        lr, rate, b = map(float, data[at + 5:at + 8])
        at += 8
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        w, b, picked = train(table[:, :d], table[:, d], w, b, lr, rate, size, steps, seed)
        print(" ".join("%.8f" % v for v in [*w, b]))
        print(" ".join("%d" % v for v in picked))


main()
