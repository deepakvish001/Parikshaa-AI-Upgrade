import sys
import numpy as np


def pull_guess(y, x, m):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        m = np.array(data[at:at + k], dtype=np.float64)
        at += k
        table = np.array(data[at:at + n * (k + 1)], dtype=np.float64).reshape(n, k + 1)
        at += n * (k + 1)
        mean, left, b = pull_guess(table[:, 0].copy(), table[:, 1:].copy(), m)
        print("%.8f %.8f" % (mean, left))
        print(" ".join("%.8f" % v for v in b))


main()
