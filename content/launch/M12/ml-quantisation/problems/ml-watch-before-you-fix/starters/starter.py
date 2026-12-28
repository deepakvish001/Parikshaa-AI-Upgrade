import sys
import numpy as np


def three_ranges(batches, m, p, b, unseen):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, n, u, b = (int(a) for a in data[at:at + 4])
        m, p = float(data[at + 4]), float(data[at + 5])
        at += 6
        batches = np.array(data[at:at + k * n], dtype=np.float64).reshape(k, n)
        at += k * n
        unseen = np.array(data[at:at + u], dtype=np.float64)
        at += u
        for row in three_ranges(batches, m, p, b, unseen):
            print("%.9f %.9f %.9f %.9f" % tuple(row + 0.0))


main()
