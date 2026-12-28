import sys
import numpy as np


def company_table(C, alpha):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        W, K, alpha = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        C = np.array(data[at:at + W * K], dtype=np.int64).reshape(W, K)
        at += W * K
        for row in company_table(C, alpha):
            print(" ".join("%.6f" % x for x in row))


main()
