import sys
import numpy as np


def cheapest_merges(X):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        X = np.array(data[at:at + n * d], dtype=np.int64).reshape(n, d)
        at += n * d
        for a, b, cost, size in cheapest_merges(X):
            print("%d %d %.6f %d" % (a, b, cost, size))


main()
