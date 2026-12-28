import sys
import numpy as np


def best_line(x, b, K):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, b, K = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        j, error, cut, rounding = best_line(x, b, K)
        print("%d %.9f %.9f %.9f" % (j, error, cut, abs(rounding)))


main()
