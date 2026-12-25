import sys
import numpy as np


def slips(a, k):
    a = a[a != 0]
    if a.size == 0:
        return a, a
    starts = np.flatnonzero(np.r_[True, a[1:] != a[:-1]])
    lengths = np.diff(np.r_[starts, a.size])
    colours = a[starts]
    lit = colours != 0
    colours, lengths = colours[lit], lengths[lit]
    count = (lengths + k - 1) // k
    size = np.full(count.sum(), k)
    size[np.cumsum(count) - 1] = lengths - (count - 1) * k
    return np.repeat(colours, count), size


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        a = data[at + 2:at + 2 + n]
        at += 2 + n
        colours, size = slips(a, int(k))
        pairs = np.column_stack((colours, size)).ravel()
        print(" ".join(map(str, [len(colours)] + pairs.tolist())))


main()
