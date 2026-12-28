import sys
import numpy as np


def contamination(pages, items, right, m, tau):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, q, m, tau = (int(x) for x in data[at:at + 4])
        at += 4
        pages = []
        for _ in range(p):
            n = int(data[at])
            pages.append(np.array(data[at + 1:at + 1 + n], dtype=np.int64))
            at += 1 + n
        items, right = [], []
        for _ in range(q):
            right.append(int(data[at]))
            n = int(data[at + 1])
            items.append(np.array(data[at + 2:at + 2 + n], dtype=np.int64))
            at += 2 + n
        scores, flagged, acc_all, acc_clean = contamination(pages, items, np.array(right), m, tau)
        print("%d %.9f %.9f" % (flagged, acc_all, acc_clean))
        print(" ".join("%.9f" % s for s in scores))


main()
