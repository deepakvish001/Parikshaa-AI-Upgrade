import sys
import numpy as np


def shift_cost(x, a, y, b):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        x = np.array(data[at:at + n], dtype=np.float64)
        a = np.array(data[at + n:at + 2 * n], dtype=np.int64)
        at += 2 * n
        y = np.array(data[at:at + m], dtype=np.float64)
        b = np.array(data[at + m:at + 2 * m], dtype=np.int64)
        at += 2 * m
        print("%.6f %.6f" % shift_cost(x, a, y, b))


main()
