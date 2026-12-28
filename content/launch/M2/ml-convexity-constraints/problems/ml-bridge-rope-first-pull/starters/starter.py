import sys
import numpy as np


def first_pull(x, y):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        x = np.array(data[at + 1:at + 1 + n], dtype=np.float64)
        y = np.array(data[at + 1 + n:at + 1 + 2 * n], dtype=np.float64)
        at += 1 + 2 * n
        i, drop = first_pull(x, y)
        print("%d %.9f" % (i, drop))


main()
