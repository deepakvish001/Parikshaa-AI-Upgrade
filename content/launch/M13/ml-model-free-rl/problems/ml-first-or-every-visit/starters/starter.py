import sys
import numpy as np


def visit_values(walks, S, gamma):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, E, gamma = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        walks = []
        for _ in range(E):
            n = int(data[at])
            stalls = np.array(data[at + 1:at + 1 + n], dtype=np.int64)
            coins = np.array(data[at + 1 + n:at + 1 + 2 * n], dtype=np.int64)
            at += 1 + 2 * n
            walks.append((stalls, coins))
        first, every = visit_values(walks, S, gamma)
        print(" ".join("%.6f" % x for x in first))
        print(" ".join("%.6f" % x for x in every))


main()
