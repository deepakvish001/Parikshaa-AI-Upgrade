import sys
import numpy as np


def empty_share(lengths, b):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, b = int(data[at]), int(data[at + 1])
        at += 2
        lengths = np.array(data[at:at + n], dtype=np.int64)
        at += n
        given, tidy = empty_share(lengths, b)
        print("%.6f %.6f" % (given, tidy))


main()
