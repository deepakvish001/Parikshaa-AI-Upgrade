import sys
import numpy as np


def average_marks(first, second):
    return (first + second).astype(np.float64) / 2


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n = data[at]
        first = np.array(data[at + 1:at + 1 + n], dtype=np.uint8)
        second = np.array(data[at + 1 + n:at + 1 + 2 * n], dtype=np.uint8)
        at += 1 + 2 * n
        print(" ".join("%.1f" % x for x in average_marks(first, second)))


main()
