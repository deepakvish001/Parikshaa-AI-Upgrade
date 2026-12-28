import sys
import numpy as np


def search_marks(grades, shown, k):
    return 0.0, 0.0, 0.0, 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        q, m, s, k = (int(z) for z in data[at:at + 4])
        at += 4
        grades = data[at:at + q * m].reshape(q, m)
        at += q * m
        shown = data[at:at + q * s].reshape(q, s)
        at += q * s
        print("%.6f %.6f %.6f %d" % search_marks(grades, shown, k))


main()
