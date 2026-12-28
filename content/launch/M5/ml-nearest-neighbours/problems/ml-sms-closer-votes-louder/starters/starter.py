import sys
import numpy as np


def folder_shares(X, folder, q, k, C):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, k, C = (int(x) for x in data[at:at + 4])
        at += 4
        table = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        q = data[at:at + d]
        at += d
        best, share = folder_shares(table[:, :d].copy(), table[:, d].copy(), q.copy(), k, C)
        print("%d %s" % (best, " ".join("%.6f" % s for s in share)))


main()
