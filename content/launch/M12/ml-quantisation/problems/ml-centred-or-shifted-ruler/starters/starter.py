import sys
import numpy as np


def two_rulers(x, b):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, b = int(data[at]), int(data[at + 1])
        x = np.array(data[at + 2:at + 2 + n], dtype=np.float64)
        at += 2 + n
        print("%.9f %.9f %s" % two_rulers(x, b))


main()
