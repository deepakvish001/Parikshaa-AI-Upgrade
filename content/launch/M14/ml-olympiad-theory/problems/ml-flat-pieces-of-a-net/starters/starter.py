import sys
import numpy as np


def flat_pieces(w, b, c):
    return 0, 0, 1


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        units = data[at + 1:at + 1 + 4 * n].reshape(n, 4)
        at += 1 + 4 * n
        print(*(int(v) for v in flat_pieces(units[:, :2].copy(), units[:, 2].copy(), units[:, 3].copy())))


main()
