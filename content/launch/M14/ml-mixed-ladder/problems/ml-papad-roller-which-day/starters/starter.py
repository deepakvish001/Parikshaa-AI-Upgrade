import sys
import numpy as np


def roller_change(x, least, price):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, least, price = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print("%d %.6f %.6f" % tuple(roller_change(x, least, price)))


main()
