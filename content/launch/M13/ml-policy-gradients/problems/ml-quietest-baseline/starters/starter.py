import sys
import numpy as np


def quietest(share, scores, points):
    return 0.0, 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, k = int(data[at]), int(data[at + 1])
        at += 2
        share = np.array(data[at:at + m], dtype=np.float64)
        at += m
        cells = np.array(data[at:at + 2 * m * k], dtype=np.float64).reshape(2, m, k)
        at += 2 * m * k
        best, plain, quiet = quietest(share, cells[0], cells[1])
        print("%.8f %.8f %.8f" % (best, plain, quiet))


main()
