import sys
import numpy as np


def net_slopes(X, Y, W1, b1, W2, b2):
    n = len(X)
    H = np.tanh(X @ W1 + b1)
    S = H @ W2 + b2
    loss = np.sum(np.logaddexp(0, S) - Y * S) / n
    by_S = ((1 + np.tanh(S / 2)) / 2 - Y) / n
    by_Z = (by_S @ W2.T) * (1 - np.tanh(H) ** 2)

    def for_bias(slopes, b):
        columns = slopes.sum(axis=0)
        return columns if len(b) == len(columns) else np.array([columns.sum()])

    return loss, X.T @ by_Z, for_bias(by_Z, b1), H.T @ by_S, for_bias(by_S, b2)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m, k, p, q = (int(v) for v in data[at:at + 6])
        at += 6
        arrays = []
        for shape in ((n, d), (n, k), (d, m), (p,), (m, k), (q,)):
            size = int(np.prod(shape))
            arrays.append(np.array(data[at:at + size], dtype=np.float64).reshape(shape))
            at += size
        loss, *slopes = net_slopes(*arrays)
        print("%.6f" % loss)
        for slope, array in zip(slopes, arrays[2:]):
            if np.shape(slope) != array.shape:
                print("wrong shape")
                continue
            for row in np.atleast_2d(slope).tolist():
                print(" ".join("%.6f" % v for v in row))


main()
