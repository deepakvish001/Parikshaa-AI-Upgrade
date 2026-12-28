import sys
import numpy as np


def moved_most(old, new, b):
    return np.zeros(old.shape[1]), 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, f, b = (int(v) for v in data[at:at + 4])
        at += 4
        cells = np.array(data[at:at + (n + m) * f], dtype=np.float64).reshape(n + m, f)
        at += (n + m) * f
        shifts, most = moved_most(cells[:n], cells[n:], b)
        print(" ".join("%.6f" % s for s in shifts))
        print(most)


main()
