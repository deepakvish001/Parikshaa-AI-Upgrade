import sys
import numpy as np


def best_guess_counts(A, share, c, v):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        M, K = int(data[at]), int(data[at + 1])
        c, v = float(data[at + 2]), float(data[at + 3])
        at += 4
        share = np.array(data[at:at + M], dtype=np.int64)
        at += M
        A = np.array(data[at:at + M * K], dtype=np.float64).reshape(M, K)
        at += M * K
        ks, own, k, both = best_guess_counts(A, share, c, v)
        print(" ".join(str(int(x)) for x in ks))
        print(" ".join("%.6f" % x for x in own))
        print("%d %.6f" % (k, both))


main()
