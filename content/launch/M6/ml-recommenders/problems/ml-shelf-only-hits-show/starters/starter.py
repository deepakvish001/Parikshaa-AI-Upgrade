import sys
import numpy as np


def audit_shelves(views, shelves, watched):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, k = (int(x) for x in data[at:at + 3])
        at += 3
        views = data[at:at + n].copy()
        at += n
        shelves = data[at:at + m * k].reshape(m, k).copy()
        at += m * k
        watched = data[at:at + m].copy()
        at += m
        print(" ".join("%.6f" % x for x in audit_shelves(views, shelves, watched)))


main()
