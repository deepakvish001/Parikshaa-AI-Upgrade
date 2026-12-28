import sys
import numpy as np


def main_directions(loans, k):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, k = (int(x) for x in data[at:at + 3])
        at += 3
        loans = data[at:at + n * d].reshape(n, d)
        at += n * d
        values, directions = main_directions(loans, k)
        for row in [values] + list(directions):
            print(" ".join("%.6f" % v for v in row))


main()
