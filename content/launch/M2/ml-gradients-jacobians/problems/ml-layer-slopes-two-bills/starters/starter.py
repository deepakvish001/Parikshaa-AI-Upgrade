import sys
import numpy as np


def chain_and_bills(weights, slopes):
    J = np.zeros((weights[-1].shape[0], weights[0].shape[1]))
    return J, 0, 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        L = int(data[at])
        at += 1
        weights, slopes = [], []
        for _ in range(L):
            rows, cols = int(data[at]), int(data[at + 1])
            at += 2
            numbers = np.array(data[at:at + rows + rows * cols], dtype=np.float64)
            at += rows + rows * cols
            slopes.append(numbers[:rows])
            weights.append(numbers[rows:].reshape(rows, cols))
        J, from_out, from_in = chain_and_bills(weights, slopes)
        print("%d %d" % (from_out, from_in))
        for row in J.tolist():
            print(" ".join("%.6f" % v for v in row))


main()
