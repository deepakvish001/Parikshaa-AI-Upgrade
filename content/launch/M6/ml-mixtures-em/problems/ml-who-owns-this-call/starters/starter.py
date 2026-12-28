import sys
import numpy as np


def share_calls(x, weights, means, variances):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, d, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        x = table(n, d)
        weights = table(1, k)[0]
        means = table(k, d)
        variances = table(k, d)
        shares, score = share_calls(x, weights, means, variances)
        print("%.6f" % score)
        for row in shares:
            print(" ".join("%.6f" % v for v in row))


main()
