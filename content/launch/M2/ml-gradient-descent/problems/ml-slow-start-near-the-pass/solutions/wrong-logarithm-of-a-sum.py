import sys
import numpy as np


def leaves_the_pass(h, w0, s, R):
    size = np.abs(w0)
    out = size >= R
    if out.any():
        return 0, int(np.argmax(out))
    grow = np.maximum(-s * h, s * h - 2)
    moving = np.flatnonzero((grow > 0) & (size > 0))
    if len(moving) == 0:
        return -1, -1
    counts = np.ceil((np.log(R) - np.log(size[moving])) / np.log(1 + grow[moving] + 1e-300))
    first = int(np.argmin(counts))
    return int(counts[first]), int(moving[first])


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
