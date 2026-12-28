import sys
import numpy as np


def train(X, y, w, lr, epochs, size, every, limit):
    lengths = []
    total = np.zeros_like(w)
    for _ in range(epochs):
        for i, start in enumerate(range(0, len(X), size)):
            part, truth = X[start:start + size], y[start:start + size]
            slope = 2 * part.T @ (part @ w - truth) / len(part)
            total = total + slope / every
            length = np.linalg.norm(total)
            if length > limit:
                total = total * (limit / length)
            if (i + 1) % every == 0:
                lengths.append(length)
                w = w - lr * total
                total = np.zeros_like(w)
    return w, lengths


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, epochs, size, every = (int(z) for z in data[at:at + 5])
        lr, limit = float(data[at + 5]), float(data[at + 6])
        at += 7
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        w, lengths = train(table[:, :d], table[:, d], w, lr, epochs, size, every, limit)
        print(" ".join("%.8f" % z for z in w))
        print(" ".join("%.8f" % z for z in lengths))


main()
