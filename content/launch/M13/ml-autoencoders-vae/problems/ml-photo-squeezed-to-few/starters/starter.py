import sys
import numpy as np


def squeeze_and_rebuild(X, m, E, D):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        part = np.array(data[at:at + rows * cols], dtype=np.float64)
        at += rows * cols
        return part.reshape(rows, cols)

    for _ in range(int(data[0])):
        n, d, k = (int(v) for v in data[at:at + 3])
        at += 3
        X, m, E, D = table(n, d), table(1, d)[0], table(d, k), table(k, d)
        rebuilt, errors, saved = squeeze_and_rebuild(X, m, E, D)
        for row in rebuilt:
            print(" ".join("%.6f" % v for v in row))
        print(" ".join("%.6f" % v for v in errors))
        print(int(saved))


main()
