import sys
import numpy as np


def leftover(shelf, weight, k):
    order = np.lexsort((-weight, shelf))
    s, w = shelf[order], weight[order]
    starts = np.flatnonzero(np.r_[True, s[1:] != s[:-1]])
    sizes = np.diff(np.r_[starts, s.size])
    place = np.arange(s.size) - np.repeat(starts, sizes)
    kept = np.where(place >= k, w, 0)
    total = np.add.reduceat(kept, starts)
    return s[starts][total > 0], total[total > 0]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(data[0]):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        names, left = leftover(data[at:at + n], data[at + n:at + 2 * n], k)
        at += 2 * n
        pairs = np.column_stack((names, left)).ravel()
        print(" ".join(map(str, [len(names)] + pairs.tolist())))


main()
