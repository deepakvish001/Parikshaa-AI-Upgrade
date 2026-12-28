import sys
import numpy as np


def walk_prints(A, B, W, c, m):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        at += rows * cols
        return np.array(data[at - rows * cols:at], dtype=np.float64).reshape(rows, cols)

    for _ in range(int(data[0])):
        n, k, d, m = [int(v) for v in data[at:at + 4]]
        at += 4
        A, B, W, c = table(n, k), table(n, k), table(k, d), table(1, d)[0]
        straight, arc = walk_prints(A, B, W, c, m)
        for row in np.concatenate((straight, arc), axis=2).reshape(n * m, 2 * d).tolist():
            print(" ".join("%.8f" % v for v in row))


main()
