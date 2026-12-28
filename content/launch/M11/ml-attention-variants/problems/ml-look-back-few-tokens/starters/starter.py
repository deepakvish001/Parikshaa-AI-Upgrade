import sys
import numpy as np


def look_back(Q, K, V, w):
    return np.zeros(V.shape)


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        part = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        n, d, p, w = (int(x) for x in data[at:at + 4])
        at += 4
        Q = table(n, d)
        K = table(n, d)
        V = table(n, p)
        out = look_back(Q, K, V, w)
        print("\n".join(" ".join("%.6f" % v for v in row) for row in out))


main()
