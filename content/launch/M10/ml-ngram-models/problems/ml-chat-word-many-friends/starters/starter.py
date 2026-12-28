import sys
import numpy as np


def friends_table(earlier, later, H, V, d, e):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, V, M, q = [int(x) for x in data[at:at + 4]]
        d = np.array(data[at + 4:at + 7], dtype=np.float64)
        e = float(data[at + 7])
        at += 8
        earlier = np.array(data[at:at + M], dtype=np.int64)
        at += M
        later = np.array(data[at:at + M], dtype=np.int64)
        at += M
        cells = np.array(data[at:at + 2 * q], dtype=np.int64).reshape(q, 2)
        at += 2 * q
        P, lam = friends_table(earlier, later, H, V, d, e)
        for a, b in cells:
            print("%.8f %.8f" % (P[a, b], lam[a]))


main()
