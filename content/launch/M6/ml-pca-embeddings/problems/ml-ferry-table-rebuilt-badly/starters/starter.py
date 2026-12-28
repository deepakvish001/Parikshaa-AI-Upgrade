import sys
import numpy as np


def rebuild(X, k):
    # this program is broken: find the faults and repair it
    U, s, Vt = np.linalg.svd(X, full_matrices=False)
    table = (U[:, :k] * s[:k]) @ Vt[:, :k].T
    if table.shape != X.shape:
        return table, 0.0
    return table, np.sqrt(np.mean((X - table) ** 2))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, k = (int(x) for x in data[at:at + 3])
        at += 3
        X = data[at:at + n * d].reshape(n, d)
        at += n * d
        table, miss = rebuild(X, k)
        for row in table:
            print(" ".join(["%.6f" % v for v in row.tolist()]))
        print("%.6f" % miss)


main()
