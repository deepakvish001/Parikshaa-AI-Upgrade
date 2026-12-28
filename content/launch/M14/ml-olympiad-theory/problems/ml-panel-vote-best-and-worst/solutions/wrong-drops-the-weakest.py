import sys
import numpy as np


def most(p, k):
    left = np.cumsum(np.sort(p)[::-1])[::-1][:k]
    return min(1.0, (left / np.arange(k, 0, -1)).min())


def vote_range(p, k):
    return 1.0 - most(1.0 - p, len(p) - k + 1), most(p, k)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        p = np.array(data[at + 2:at + 2 + n], dtype=np.float64)
        at += 2 + n
        low, high = vote_range(p, k)
        print("%.9f %.9f" % (low, high))


main()
