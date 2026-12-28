import sys
import numpy as np


def leaves_the_pass(h, w0, s, R):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, s, R = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        h = np.array(data[at:at + d], dtype=np.float64)
        at += d
        w0 = np.array(data[at:at + d], dtype=np.float64)
        at += d
        print("%d %d" % leaves_the_pass(h, w0, s, R))


main()
