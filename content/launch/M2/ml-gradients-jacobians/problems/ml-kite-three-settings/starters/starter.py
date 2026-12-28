import sys
import numpy as np


def kite_moves(settings, changes):
    pass


def show(row):
    return " ".join("%.6f" % (round(float(v), 6) + 0.0) for v in row)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        rows = np.array(data[at:at + 6 * n], dtype=np.float64).reshape(n, 6)
        at += 6 * n
        J, move, miss = kite_moves(rows[:, :3].copy(), rows[:, 3:].copy())
        for i in range(n):
            print(show(J[i].ravel()))
            print(show(list(move[i]) + [miss[i]]))


main()
