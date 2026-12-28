import sys
import numpy as np


def run_saved(flat, sizes, acts, has_bias, X):
    # TODO: your code here
    return np.zeros((len(X), sizes[-1]))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        sizes = [int(v) for v in data[at:at + m + 1]]
        at += m + 1
        acts = data[at:at + m]
        at += m
        has_bias = [int(v) for v in data[at:at + m]]
        at += m
        length = sum(sizes[k + 1] * (sizes[k] + has_bias[k]) for k in range(m))
        flat = np.array(data[at:at + length], dtype=np.float64)
        at += length
        X = np.array(data[at:at + n * sizes[0]], dtype=np.float64).reshape(n, sizes[0])
        at += n * sizes[0]
        for row in run_saved(flat, sizes, acts, has_bias, X):
            print(" ".join("%.6f" % v for v in row))


main()
