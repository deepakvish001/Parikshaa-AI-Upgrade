import sys
import numpy as np


def share_budget(T, B, E, tau):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, B, E, tau = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        T = np.array(data[at + 4:at + 4 + m], dtype=np.int64)
        at += 4 + m
        x = share_budget(T, B, E, tau)
        print("-1" if x is None else " ".join("%.9f" % v for v in x))


main()
