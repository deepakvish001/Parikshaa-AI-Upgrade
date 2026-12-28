import sys
import numpy as np


def depths_for(c, y, lo, hi, x0, steps):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, steps = int(data[at]), int(data[at + 1]), int(data[at + 2])
        lo, hi, x0 = map(float, data[at + 3:at + 6])
        at += 6
        c = np.array(data[at:at + m + 1], dtype=np.float64)
        at += m + 1
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        x, halvings = depths_for(c, y, lo, hi, x0, steps)
        print(" ".join("%.9f" % v for v in x))
        print(" ".join("%d" % v for v in halvings))


main()
