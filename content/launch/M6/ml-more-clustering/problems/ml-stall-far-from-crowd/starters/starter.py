import sys
import numpy as np


def lonely_scores(X, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.int64).reshape(n, d)
        at += n * d
        print(" ".join("%.6f" % v for v in lonely_scores(X, k)))


main()
