import sys
import numpy as np


def pair_order(search, grades, scores):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        search, grades, scores = data[at:at + 3 * n].reshape(3, n).copy()
        at += 3 * n
        print("%d %d %d %.6f" % pair_order(search, grades, scores))


main()
