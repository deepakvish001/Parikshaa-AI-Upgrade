import sys
import numpy as np


def dial_slopes(X, y, X2, y2, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d = (int(x) for x in data[at:at + 3])
        at += 3
        k = np.array(data[at:at + d], dtype=np.float64)
        at += d
        size = (n + m) * (d + 1)
        rows = np.array(data[at:at + size], dtype=np.float64).reshape(n + m, d + 1)
        at += size
        s, slopes = dial_slopes(rows[:n, :d], rows[:n, d], rows[n:, :d], rows[n:, d], k)
        print("%.6f " % s + " ".join("%.6f" % v for v in slopes))


main()
