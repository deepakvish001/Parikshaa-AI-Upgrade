import sys
import bisect
import numpy as np


def tray_report(arrive, cups, patience, trip):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, cups, patience, trip = (int(v) for v in data[at:at + 4])
        at += 4
        half, slow, fill = tray_report(data[at:at + n], cups, patience, trip)
        at += n
        print("%d %d %.6f" % (half, slow, fill))


main()
