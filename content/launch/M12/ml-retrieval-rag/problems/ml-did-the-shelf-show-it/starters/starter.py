import sys
import numpy as np


def shelf_marks(shown, right, k):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        q, m, b, k = (int(x) for x in data[at:at + 4])
        at += 4
        shown = data[at:at + q * m].reshape(q, m).copy()
        at += q * m
        right = np.zeros((q, b), dtype=bool)
        for i in range(q):
            c = int(data[at])
            right[i, data[at + 1:at + 1 + c]] = True
            at += 1 + c
        found, early = shelf_marks(shown, right, k)
        print("%.6f %.6f" % (found, early))


main()
