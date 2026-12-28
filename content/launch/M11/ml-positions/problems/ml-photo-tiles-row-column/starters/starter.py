import sys
import numpy as np


def album_attention(q, k, v, grids, base):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, P, d, m, base = [int(x) for x in data[at:at + 5]]
        at += 5
        grids = np.array(data[at:at + 2 * P], dtype=np.int64).reshape(P, 2)
        at += 2 * P
        T = int((1 + grids[:, 0] * grids[:, 1]).sum())
        size = H * T * (2 * d + m)
        table = np.array(data[at:at + size], dtype=np.float64).reshape(H, T, 2 * d + m)
        at += size
        out = album_attention(table[:, :, :d].copy(), table[:, :, d:2 * d].copy(), table[:, :, 2 * d:].copy(), grids, base)
        for row in np.asarray(out).reshape(H * T, m).tolist():
            print(" ".join("%.6f" % x for x in row))


main()
