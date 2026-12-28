import sys
import numpy as np


def use_drawer(Z, E, G, gamma):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        at += rows * cols
        return np.array(data[at - rows * cols:at], dtype=np.float64).reshape(rows, cols)

    for _ in range(int(data[0])):
        n, m, k = [int(v) for v in data[at:at + 3]]
        gamma = float(data[at + 3])
        at += 4
        Z, E, G = table(n, k), table(m, k), table(n, k)
        s, drawer, loyalty, busy, for_codes, for_stamps = use_drawer(Z, E, G, gamma)
        print(" ".join(str(int(v)) for v in s))
        print("%.8f %.8f %.8f" % (drawer, loyalty, busy))
        for row in for_codes.tolist() + for_stamps.tolist():
            print(" ".join("%.8f" % v for v in row))


main()
