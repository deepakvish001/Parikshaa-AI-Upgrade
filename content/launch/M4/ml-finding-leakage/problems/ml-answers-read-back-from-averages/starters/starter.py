import sys
import numpy as np


def read_back(area, shown, m):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        area = np.array(data[at:at + n], dtype=np.int64)
        at += n
        shown = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print(" ".join("unknown" if v != v else "%.6f" % v for v in read_back(area, shown, m).tolist()))


main()
