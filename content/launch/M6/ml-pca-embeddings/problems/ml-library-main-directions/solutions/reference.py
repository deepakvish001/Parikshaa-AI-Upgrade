import sys
import numpy as np


def main_directions(loans, k):
    n = loans.shape[0]
    centred = loans - loans.mean(axis=0)
    cov = centred.T @ centred / (n - 1)
    values, vectors = np.linalg.eigh(cov)
    values = values[::-1][:k]
    directions = vectors[:, ::-1][:, :k].T
    size = np.abs(directions)
    lead = np.argmax(size > size.max(axis=1, keepdims=True) - 1e-9, axis=1)
    flip = np.where(directions[np.arange(k), lead] < 0, -1.0, 1.0)
    return values, directions * flip[:, None]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, k = (int(x) for x in data[at:at + 3])
        at += 3
        loans = data[at:at + n * d].reshape(n, d)
        at += n * d
        values, directions = main_directions(loans, k)
        for row in [values] + list(directions):
            print(" ".join("%.6f" % v for v in row))


main()
