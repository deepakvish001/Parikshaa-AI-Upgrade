import sys
import numpy as np


def find_the_floor(sizes, losses, weights, powers, big):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, big = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        sizes, losses, weights = np.array(data[at:at + 3 * n], dtype=np.float64).reshape(3, n)
        at += 3 * n
        powers = np.array(data[at:at + q], dtype=np.float64)
        at += q
        print("%.9f %.9f %.9f %.9f" % tuple(find_the_floor(sizes, losses, weights, powers, big)))


main()
