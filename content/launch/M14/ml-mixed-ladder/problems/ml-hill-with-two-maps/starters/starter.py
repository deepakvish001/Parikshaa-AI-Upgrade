import sys
import numpy as np


def match_maps(a, b, w):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        table = np.array(data[at:at + 7 * n], dtype=np.float64).reshape(n, 7)
        at += 7 * n
        s, r, move, misfit = match_maps(table[:, :3], table[:, 3:6], table[:, 6])
        print("%.6f %.6f" % (s, misfit))
        for row in [r[0], r[1], r[2], move]:
            print(" ".join("%.6f" % (round(float(x), 9) + 0.0) for x in row))


main()
