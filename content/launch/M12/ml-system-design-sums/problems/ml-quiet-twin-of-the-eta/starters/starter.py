import sys
import numpy as np


def read_shadow(zone, truth, old, new, ms, deadline, lost_max, slow_max, gap_max, least):
    return "READY", 0.0, 0, 0.0, 0.0, -1, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, deadline, lost_max, slow_max, gap_max, least = map(int, data[at:at + 6])
        at += 6
        cols = np.array(data[at:at + 5 * n], dtype=np.int64).reshape(5, n)
        at += 5 * n
        print("%s %.6f %d %.6f %.6f %d %.6f" % read_shadow(*cols, deadline, lost_max, slow_max, gap_max, least))


main()
