import sys
import numpy as np


def best_turn(parent, kind, weight, points):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        parent, kind, weight = np.array(data[at:at + 3 * n], dtype=np.int64).reshape(3, n)
        at += 3 * n
        points = np.array(data[at:at + n], dtype=np.float64)
        at += n
        value, go = best_turn(parent, kind, weight, points)
        print("%.6f %d" % (value, go))


main()
