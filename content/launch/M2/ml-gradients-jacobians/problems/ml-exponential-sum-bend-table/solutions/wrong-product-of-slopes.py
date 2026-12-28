import sys
import numpy as np


def bend_table(A, w, x):
    size = w * np.exp(A @ x)
    slope = A.T @ size
    return np.outer(slope, slope) / (size.sum() or 1.0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        numbers = np.array(data[at:at + n + d + n * d], dtype=np.float64)
        at += n + d + n * d
        w, x, A = numbers[:n], numbers[n:n + d], numbers[n + d:].reshape(n, d)
        for row in bend_table(A, w, x).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
