import sys
import numpy as np


def squeeze_and_rebuild(X, m, E, D):
    n, d = X.shape
    k = D.shape[0]
    codes = (X - X.mean(axis=0)) @ E
    rebuilt = codes @ D + m
    errors = ((rebuilt - X) ** 2).mean(axis=1)
    saved = n * d - (n * k + k * d + d)
    return rebuilt, errors, saved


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
