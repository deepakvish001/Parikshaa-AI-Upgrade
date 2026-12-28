import sys
import numpy as np


def wicket_waits(p, k, q):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, m, r = float(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        k = np.array(data[at:at + m], dtype=np.int64)
        at += m
        q = np.array(data[at:at + r], dtype=np.float64)
        at += r
        on, after, mean, fewest = wicket_waits(p, k, q)
        print("%.6f" % mean)
        for a, b in zip(on, after):
            print("%.6f %.6f" % (a, b))
        print(" ".join("%d" % n for n in fewest))


main()
