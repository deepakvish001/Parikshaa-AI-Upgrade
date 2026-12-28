import sys
import numpy as np


def flip_radius(W, b, x, y):
    return np.zeros(len(b)), -1.0, -1.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        k, d, y = (int(q) for q in data[at:at + 3])
        at += 3
        x = data[at:at + d].copy()
        at += d
        table = data[at:at + k * (d + 1)].reshape(k, d + 1)
        at += k * (d + 1)
        radii, best, whole = flip_radius(table[:, :d].copy(), table[:, d].copy(), x, y)
        print(" ".join("%.6f" % q for q in radii))
        print("%.6f %.6f" % (best, whole))


main()
