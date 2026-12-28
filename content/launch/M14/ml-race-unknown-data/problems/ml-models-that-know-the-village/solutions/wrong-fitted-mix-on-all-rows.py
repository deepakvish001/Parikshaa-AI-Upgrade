import sys
import numpy as np


def blend_for_new_villages(trained, village, truth, said, said_new):
    table = np.c_[np.ones(len(said)), said]
    w = np.linalg.lstsq(table, truth, rcond=None)[0]
    return np.c_[np.ones(len(said_new)), said_new] @ w
    honest = trained[:, village - 1].T == 0
    count = honest.sum(axis=0)
    some = np.maximum(count, 1)
    error = said - truth[:, None]
    lean = (error * honest).sum(axis=0) / some
    mse = ((error - lean) ** 2 * honest).sum(axis=0) / some
    weight = np.where(count > 0, 1.0 / np.maximum(mse, 1e-9) ** 2, 0.0)
    return (said_new - lean) @ weight / weight.sum()


def main():
    rows = sys.stdin.read().strip().split("\n")
    at = 1

    def table(count):
        nonlocal at
        block = np.array(" ".join(rows[at:at + count]).split(), dtype=np.float64).reshape(count, -1)
        at += count
        return block

    for _ in range(int(rows[0])):
        _, _, g, k, n, m = map(int, rows[at].split())
        at += 1
        trained = table(k).astype(np.int64)
        old = table(n)
        new = table(m)
        out = blend_for_new_villages(trained, old[:, 0].astype(np.int64), old[:, 1].copy(), old[:, 2:].copy(), new[:, 1:].copy())
        print(" ".join("%.4f" % x for x in np.asarray(out).ravel()))


main()
