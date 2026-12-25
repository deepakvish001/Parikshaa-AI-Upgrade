import sys
import numpy as np


def gap_to_best(marks):
    # TODO: return best of each row minus each mark
    pass


def main():
    d = sys.stdin.read().split()
    p = 1
    for _ in range(int(d[0])):
        s, k = int(d[p]), int(d[p + 1])
        p += 2
        marks = np.array(d[p:p + s * k], dtype=np.int64).reshape(s, k)
        p += s * k
        for row in gap_to_best(marks).tolist():
            print(*row)


main()
