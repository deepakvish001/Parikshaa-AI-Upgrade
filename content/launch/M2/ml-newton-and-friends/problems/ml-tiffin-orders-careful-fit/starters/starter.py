import sys
import numpy as np


def careful_fit(x, y, start, damp, tries):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, tries, damp = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        start = np.array(data[at:at + 3], dtype=np.float64)
        at += 3
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        p, miss, last = careful_fit(x, y, start, damp, tries)
        print(" ".join("%.9f" % v for v in [*p, miss, last]))


main()
