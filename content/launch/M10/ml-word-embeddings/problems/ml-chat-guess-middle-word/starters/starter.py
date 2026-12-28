import sys
import numpy as np


def middle_word_step(A, B, ids, mask, y):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols, kind):
        nonlocal at
        block = np.array(data[at:at + rows * cols], dtype=kind).reshape(rows, cols)
        at += rows * cols
        return block

    for _ in range(int(data[0])):
        V, d, n, L = take(1, 4, np.int64)[0].tolist()
        A, B = take(V, d, np.float64), take(V, d, np.float64)
        ids, mask = take(n, L, np.int64), take(n, L, np.int64)
        J, slope_a, slope_b = middle_word_step(A, B, ids, mask, take(1, n, np.int64)[0])
        print("%.6f" % J)
        for table in (slope_a, slope_b):
            for row in table:
                print(" ".join("%.6f" % x for x in row))


main()
