import sys
import numpy as np


def company_table(C, alpha):
    M = np.zeros(C.shape)
    N = C.sum()
    if N == 0:
        return M
    word = C.sum(axis=1, keepdims=True) ** alpha
    word = word / word.sum()
    smooth = C.sum(axis=0)
    context = smooth / smooth.sum()
    luck = word * context
    seen = C > 0
    M[seen] = np.log2(C[seen] / N / luck[seen])
    return np.maximum(M, 0.0)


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
