import sys
import numpy as np


def best_tree(r, N, D, c, v):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, N, D = int(data[at]), int(data[at + 1]), int(data[at + 2])
        c, v = float(data[at + 3]), float(data[at + 4])
        r = np.array(data[at + 5:at + 5 + B], dtype=np.float64)
        at += 5 + B
        speed, nodes, depth = best_tree(r, N, D, c, v)
        print("%.9f %d %d" % (speed, nodes, depth))


main()
