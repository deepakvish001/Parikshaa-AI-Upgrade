import sys
import numpy as np


def agreement(first, second, k):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        first, second = data[at:at + n], data[at + n:at + 2 * n]
        at += 2 * n
        print("%.6f %.6f %.6f" % agreement(first, second, k))


main()
