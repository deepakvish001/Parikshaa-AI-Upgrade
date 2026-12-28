import sys
import numpy as np


def small_fix(W, A, B, alpha, X):
    scale = alpha / A.shape[0]
    Y = X @ W.T + scale * ((X @ A.T) @ B.T)
    product = B @ A
    M = W + scale * product
    trained = A.size + B.size
    rank = int(min(np.linalg.matrix_rank(A), np.linalg.matrix_rank(B)))
    return Y, M, trained, rank


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, columns):
        nonlocal at
        got = np.array(data[at:at + rows * columns], dtype=np.float64).reshape(rows, columns)
        at += rows * columns
        return got

    for _ in range(int(data[0])):
        out, wide, r, n, alpha = (int(x) for x in data[at:at + 5])
        at += 5
        W, A, B, X = table(out, wide), table(r, wide), table(out, r), table(n, wide)
        Y, M, trained, rank = small_fix(W, A, B, alpha, X)
        print(int(trained), int(rank))
        for part in (Y.reshape(n, out), M.reshape(out, wide)):
            for row in part.tolist():
                print(" ".join("%.6f" % v for v in row))


main()
