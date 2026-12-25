import sys
import numpy as np


def leftover(shelf, weight, k):
    # return (shelves, weights_left)
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(data[0]):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        names, left = leftover(data[at:at + n], data[at + n:at + 2 * n], k)
        at += 2 * n
        pairs = np.column_stack((names, left)).ravel()
        print(" ".join(map(str, [len(names)] + pairs.tolist())))


main()
