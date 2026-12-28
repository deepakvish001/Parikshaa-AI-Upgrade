import sys
import numpy as np


def calm_lines(count, window, alpha):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, window, alpha = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        count = np.array(data[at:at + n], dtype=np.int64)
        at += n
        even, fading, w1, w2 = calm_lines(count, window, alpha)
        print(" ".join("%.6f" % v for v in even))
        print(" ".join("%.6f" % v for v in fading))
        print("%.6f %.6f" % (w1, w2))


main()
