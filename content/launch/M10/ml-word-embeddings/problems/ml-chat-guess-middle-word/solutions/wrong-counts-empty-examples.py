import sys
import numpy as np


def middle_word_step(A, B, ids, mask, y):
    slope_a = np.zeros_like(A)
    count = mask.sum(axis=1)
    use = count > 0
    if not use.any():
        return 0.0, slope_a, np.zeros_like(B)
    ids, mask, y, count = ids[use], mask[use], y[use], count[use]
    n = len(y)
    part = mask / count[:, None]
    h = np.einsum("nl,nld->nd", part, A[ids])
    s = h @ B.T
    s = s - s.max(axis=1, keepdims=True)
    p = np.exp(s)
    whole = p.sum(axis=1, keepdims=True)
    p = p / whole
    rows = np.arange(n)
    J = np.mean(np.log(whole[:, 0]) - s[rows, y])
    p[rows, y] -= 1.0
    J = J * n / len(use)
    r = p / len(use)
    slope_b = r.T @ h
    back = r @ B
    np.add.at(slope_a, ids, part[:, :, None] * back[:, None, :])
    return J, slope_a, slope_b


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols, kind):
        nonlocal at
        block = np.array(data[at:at + rows * cols], dtype=kind).reshape(rows, cols)
        at += rows * cols
        return block

    for _ in range(int(data[0])):
        V, d, n, L = take(1, 4, np.int64)[0].tolist()
        A, B = take(V, d, np.float64), take(V, d, np.float64)
        ids, mask = take(n, L, np.int64), take(n, L, np.int64)
        J, slope_a, slope_b = middle_word_step(A, B, ids, mask, take(1, n, np.int64)[0])
        print("%.6f" % J)
        for table in (slope_a, slope_b):
            for row in table:
                print(" ".join("%.6f" % x for x in row))


main()
