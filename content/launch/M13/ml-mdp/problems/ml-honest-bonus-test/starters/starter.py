import sys
import numpy as np


def find_marks(n, src, dst, bonus, gamma):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, gamma = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        table = np.array(data[at:at + 3 * m], dtype=np.float64).reshape(m, 3)
        at += 3 * m
        marks = find_marks(n, table[:, 0].astype(np.int64), table[:, 1].astype(np.int64), table[:, 2].copy(), gamma)
        if marks is None:
            print("NO")
        else:
            print("YES")
            print(" ".join("%.6f" % (round(float(x), 6) + 0.0) for x in marks))


main()
