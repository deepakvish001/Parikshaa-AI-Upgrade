import sys
import numpy as np


def lot_to_pixels(K, R, centre, points, width, height, near):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, width, height, near = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        K = data[at:at + 9].reshape(3, 3)
        R = data[at + 9:at + 18].reshape(3, 3)
        centre = data[at + 18:at + 21]
        at += 21
        points = data[at:at + 4 * n].reshape(n, 4)
        at += 4 * n
        status, pixels = lot_to_pixels(K, R, centre, points, width, height, near)
        print("\n".join("%d %.6f %.6f" % (s, p[0], p[1]) for s, p in zip(status.tolist(), pixels.tolist())))


main()
