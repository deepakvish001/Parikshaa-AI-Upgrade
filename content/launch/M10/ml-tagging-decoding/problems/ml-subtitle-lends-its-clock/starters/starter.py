import sys
import numpy as np


def lend_clock(script, heard, start, end, total):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, total = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        script = data[at:at + m]
        at += m
        heard = data[at:at + 3 * n:3]
        start = np.array(data[at + 1:at + 3 * n:3], dtype=np.float64)
        end = np.array(data[at + 2:at + 3 * n:3], dtype=np.float64)
        at += 3 * n
        cost, begin, stop = lend_clock(script, heard, start, end, total)
        print(int(cost))
        for a, b in zip(begin, stop):
            print("%.6f %.6f" % (a, b))


main()
