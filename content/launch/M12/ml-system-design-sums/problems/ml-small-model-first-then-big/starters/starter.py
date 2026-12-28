import sys
import numpy as np


def cheapest_cascade(small, big, slice_of, conf, small_ok, big_ok, target):
    return None


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        G, n, target = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        parts = []
        for size, kind in ((G, np.int64), (G, np.int64), (n, np.int64), (n, np.float64), (n, np.int64), (n, np.int64)):
            parts.append(np.array(data[at:at + size], dtype=kind))
            at += size
        got = cheapest_cascade(*parts, target)
        if got is None:
            print(-1)
        else:
            print(got[0], got[1], *["%.3f" % x for x in got[2]])


main()
