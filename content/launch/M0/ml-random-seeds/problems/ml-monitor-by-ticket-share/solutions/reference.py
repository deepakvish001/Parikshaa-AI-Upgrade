import sys
import numpy as np


def pick_monitors(tickets, u):
    ends = np.cumsum(tickets)
    return np.searchsorted(ends, u * ends[-1], side="right")


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        tickets = np.array(data[at:at + n], dtype=np.int64)
        at += n
        u = np.array(data[at:at + m], dtype=np.float64)
        at += m
        print(" ".join("%d" % i for i in pick_monitors(tickets, u)))


main()
