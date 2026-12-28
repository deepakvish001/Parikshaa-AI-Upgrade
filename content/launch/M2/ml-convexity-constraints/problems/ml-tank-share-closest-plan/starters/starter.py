import sys
import numpy as np


def share_tank(V, B):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, d = int(data[at]), int(data[at + 1])
        at += 2
        B = np.array(data[at:at + m], dtype=np.float64)
        at += m
        V = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        W = share_tank(V, B)
        for row in W:
            print(" ".join("%.9f" % x for x in row))


main()
