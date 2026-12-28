import sys
import numpy as np


def walk_table(homes, stops):
    gap = homes[:, np.newaxis, :] - stops[np.newaxis, :, :]
    return np.sqrt((gap ** 2).sum(axis=2))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        homes = np.array(data[at:at + 2 * n], dtype=np.float64).reshape(n, 2)
        at += 2 * n
        stops = np.array(data[at:at + 2 * m], dtype=np.float64).reshape(m, 2)
        at += 2 * m
        table = np.asarray(walk_table(homes, stops))
        print(*table.shape)
        for row in table:
            print(" ".join("%.2f" % v for v in row))


main()
