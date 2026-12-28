import sys
import numpy as np


def fall_back_table(C, u, d):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, V, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        d = float(data[at + 3])
        at += 4
        u = np.array(data[at:at + V], dtype=np.int64)
        at += V
        C = np.array(data[at:at + H * V], dtype=np.int64).reshape(H, V)
        at += H * V
        cells = np.array(data[at:at + 2 * q], dtype=np.int64).reshape(q, 2)
        at += 2 * q
        Q, alpha = fall_back_table(C, u, d)
        for a, b in cells:
            print("%.8f %.8f" % (Q[a, b], alpha[a]))


main()
