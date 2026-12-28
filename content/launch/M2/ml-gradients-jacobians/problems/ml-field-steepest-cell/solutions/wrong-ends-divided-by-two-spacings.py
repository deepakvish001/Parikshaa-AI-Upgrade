import sys
import numpy as np


def field_slopes(H, dx, dy):
    r, c = H.shape
    P = np.pad(H, 1, mode="edge")
    gx = (P[1:-1, 2:] - P[1:-1, :-2]) / (2 * dx)
    gy = (P[2:, 1:-1] - P[:-2, 1:-1]) / (2 * dy)
    steep = np.sqrt(gx ** 2 + gy ** 2)
    first = int(np.argmax(steep > steep.max() - 1e-9))
    return gx, gy, first // c, first % c


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, c, dx, dy = (int(v) for v in data[at:at + 4])
        at += 4
        H = np.array(data[at:at + r * c], dtype=np.float64).reshape(r, c)
        at += r * c
        gx, gy, row, col = field_slopes(H, dx, dy)
        for g in (gx, gy):
            for line in g:
                print(" ".join("%.6f" % v for v in line))
        print(row, col)


main()
