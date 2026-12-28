import sys
import numpy as np


def fold_rates(shop, back, fold, m):
    _, s = np.unique(shop, return_inverse=True)
    k = int(fold.max()) + 1
    size = (int(s.max()) + 1) * k
    cell = s * k + fold
    rows = np.bincount(cell, minlength=size).reshape(-1, k)
    ones = np.bincount(cell, weights=back, minlength=size).reshape(-1, k)
    mu = (ones.sum() - ones.sum(axis=0)) / np.maximum(rows.sum() - rows.sum(axis=0), 1)
    c = rows.sum(axis=1, keepdims=True) + 0 * rows
    r = ones.sum(axis=1, keepdims=True) + 0 * ones
    rate = np.where(c > 0, (r + m * mu) / np.maximum(c + m, 1), mu)
    return rate[s, fold]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m = data[at:at + 2].tolist()
        at += 2
        shop = data[at:at + n].copy()
        back = data[at + n:at + 2 * n].copy()
        fold = data[at + 2 * n:at + 3 * n].copy()
        at += 3 * n
        out.append(" ".join("%.6f" % x for x in fold_rates(shop, back, fold, m)))
    print("\n".join(out))


main()
