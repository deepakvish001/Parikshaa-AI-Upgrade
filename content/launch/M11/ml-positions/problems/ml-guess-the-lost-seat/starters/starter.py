import sys
import numpy as np


def find_seats(x, y, P, base):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, P, base = [int(x) for x in data[at:at + 4]]
        at += 4
        table = np.array(data[at:at + 2 * n * d], dtype=np.float64).reshape(n, 2 * d)
        at += 2 * n * d
        seat, miss = find_seats(table[:, :d].copy(), table[:, d:].copy(), P, base)
        for s, m in zip(np.asarray(seat).tolist(), np.asarray(miss).tolist()):
            print("%d %.6f" % (s, m))


main()
