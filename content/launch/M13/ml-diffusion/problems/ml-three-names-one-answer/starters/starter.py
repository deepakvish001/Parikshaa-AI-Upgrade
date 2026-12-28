import sys
import numpy as np


def all_three(kind, given, x, share):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, D = int(data[at]), int(data[at + 1])
        at += 2
        block = np.array(data[at:at + N * (2 + 2 * D)], dtype=np.float64).reshape(N, 2 + 2 * D)
        at += N * (2 + 2 * D)
        kind = block[:, 0].astype(np.int64)
        given, x = block[:, 2:2 + D].copy(), block[:, 2 + D:].copy()
        for three in zip(*all_three(kind, given, x, block[:, 1].copy())):
            for row in three:
                print(" ".join("%.6f" % v for v in row))


main()
