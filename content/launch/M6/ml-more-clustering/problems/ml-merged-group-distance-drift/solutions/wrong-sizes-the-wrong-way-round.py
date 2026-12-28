import sys
import numpy as np


def join_heights(table):
    D = table.astype(np.float64)
    np.fill_diagonal(D, np.inf)
    size = np.ones(len(D))
    heights = []
    for _ in range(len(D) - 1):
        # the closest two groups, i before j
        i, j = divmod(int(np.argmin(D)), len(D))
        heights.append(D[i, j])
        # group j moves into group i
        row = (size[j] * D[i] + size[i] * D[j]) / (size[i] + size[j])
        size[i] += size[j]
        D[i] = row
        D[:, i] = row
        D[i, i] = np.inf
        D[j] = np.inf
        D[:, j] = np.inf
    return heights


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        table = data[at + 1:at + 1 + n * n].reshape(n, n)
        at += 1 + n * n
        print(" ".join("%.6f" % h for h in join_heights(table)))


main()
