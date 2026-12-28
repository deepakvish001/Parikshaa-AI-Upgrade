import sys
import numpy as np


def find_floor(A, b, c, x0, floor, share, tol, most):
    return x0, 0, 0, 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, most = int(data[at]), int(data[at + 1])
        floor, share, tol = map(float, data[at + 2:at + 5])
        at += 5
        rows = np.array(data[at:at + (d + 3) * d], dtype=np.float64).reshape(d + 3, d)
        at += (d + 3) * d
        x, jumps, halvings, shifted = find_floor(rows[:d], rows[d], rows[d + 1], rows[d + 2], floor, share, tol, most)
        print(" ".join("%.9f" % v for v in x))
        print("%d %d %d" % (jumps, halvings, shifted))


main()
