import sys
import numpy as np


def train(X, y, w, lr, epochs, size, every, limit):
    lengths = []
    for _ in range(epochs):
        total, rows = np.zeros_like(w), 0
        for i, start in enumerate(range(0, len(X), size)):
            part, truth = X[start:start + size], y[start:start + size]
            total = total + 2 * part.T @ (part @ w - truth)
            rows += len(part)
            if (i + 1) % every == 0 or start + size >= len(X):
                g = total / (size * every)
                length = np.linalg.norm(g)
                lengths.append(length)
                if length > limit:
                    g = g * (limit / length)
                w = w - lr * g
                total, rows = np.zeros_like(w), 0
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
