import sys
import numpy as np


def menu_distances(orders):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        orders = np.array(data[at:at + n * k], dtype=np.int64).reshape(n, k)
        at += n * k
        out = np.asarray(menu_distances(orders), dtype=np.float64)
        for row in out.reshape(n, n).tolist():
            print(" ".join("%.7f" % x for x in row))


main()
