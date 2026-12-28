import sys
import numpy as np


def train(X, y, group, step, a, b, c, rounds):
    n, d = X.shape
    w = np.zeros(d)

    def lengths(z):
        return np.sqrt(np.bincount(group, weights=z * z, minlength=d))

    for _ in range(rounds):
        v = w - step * (X.T @ (X @ w - y)) / n
        z = np.sign(v) * np.maximum(np.abs(v) - step * a, 0.0)
        size = lengths(z)
        keep = np.maximum(size - step * c, 0.0) / np.where(size > 0, size, 1.0)
        w = z * keep[group] / (1 + step * b)
    miss = X @ w - y
    cost = miss @ miss / (2 * n) + a * np.abs(w).sum() + b / 2 * (w @ w) + c * lengths(w).sum()
    return w, cost


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, rounds = (int(x) for x in data[at:at + 3])
        step, a, b, c = (float(x) for x in data[at + 3:at + 7])
        at += 7
        group = np.array(data[at:at + d], dtype=np.int64)
        at += d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        w, cost = train(X, y, group, step, a, b, c, rounds)
        print(" ".join("%.9f" % x for x in w))
        print("%.9f" % cost)


main()
