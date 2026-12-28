import sys
import numpy as np


def late_together(first, second, limit):
    a = first > limit
    b = second > limit
    pa, pb = np.mean(a), np.mean(b)
    both = np.mean(a & b)
    return pa, pb, both, abs(both - pa * pb)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, limit = int(data[at]), int(data[at + 1])
        first = np.array(data[at + 2:at + 2 + n], dtype=np.int64)
        second = np.array(data[at + 2 + n:at + 2 + 2 * n], dtype=np.int64)
        at += 2 + 2 * n
        pa, pb, both, gap = late_together(first, second, limit)
        print("%.6f %.6f %.6f %.6f" % (pa, pb, both, gap))


main()
