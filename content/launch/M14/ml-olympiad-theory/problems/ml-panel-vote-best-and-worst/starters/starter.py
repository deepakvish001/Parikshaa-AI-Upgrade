import sys
import numpy as np


def vote_range(p, k):
    return 0.0, 1.0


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
