import sys
import numpy as np


def split_calls(X, width):
    gap = ((X[:, None, :] - X[None, :, :]) ** 2).sum(axis=2)
    w = np.exp(-gap / (2 * width * width))
    np.fill_diagonal(w, 0.0)
    d = w.sum(axis=1)
    root = np.sqrt(d)
    matrix = np.eye(len(X)) - w / root[:, None] / root[None, :]
    values, vectors = np.linalg.eigh(matrix)
    v = vectors[:, 1]
    labels = ((v > 0) != (v[0] > 0)).astype(np.int64)
    one = labels == 1
    cut = w[~one][:, one].sum()
    price = cut / (~one).sum() + cut / max(1, one.sum())
    return labels, float(values[1]), float(price)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, width = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        labels, value, price = split_calls(X, width)
        print("%.6f %.6f" % (value, price))
        print(" ".join(str(int(v)) for v in labels))


main()
