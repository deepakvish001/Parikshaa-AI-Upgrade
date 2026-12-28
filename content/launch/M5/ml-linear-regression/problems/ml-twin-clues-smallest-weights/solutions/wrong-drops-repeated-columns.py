import sys
import numpy as np


def smallest_weights(X, y):
    U, s, Vt = np.linalg.svd(X, full_matrices=False)
    rank = int((s > 1e-9 * s[0]).sum())
    V = Vt[:rank].T
    keep = []
    for j in range(X.shape[1]):
        if np.linalg.matrix_rank(X[:, keep + [j]]) > len(keep):
            keep.append(j)
    w = np.zeros(X.shape[1])
    if keep:
        w[keep] = np.linalg.lstsq(X[:, keep], y, rcond=None)[0]
    fixed = ((V * V).sum(axis=1) > 1 - 1e-7).astype(int)
    return rank, w, fixed


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        rank, w, fixed = smallest_weights(rows[:, :-1].copy(), rows[:, -1].copy())
        print(int(rank))
        print(" ".join("%.9f" % v for v in w))
        print(" ".join("%d" % v for v in fixed))


main()
