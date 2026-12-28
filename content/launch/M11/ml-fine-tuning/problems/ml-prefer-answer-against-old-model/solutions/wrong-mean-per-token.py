import sys
import numpy as np


def push_of_pairs(good_new, good_old, good_mask, bad_new, bad_old, bad_mask, beta):
    good = ((good_new - good_old) * good_mask).sum(axis=1) / np.maximum(good_mask.sum(axis=1), 1)
    bad = ((bad_new - bad_old) * bad_mask).sum(axis=1) / np.maximum(bad_mask.sum(axis=1), 1)
    z = beta * (good - bad)
    loss = np.logaddexp(0.0, -z).mean()
    push = beta * np.exp(-np.logaddexp(0.0, z))
    return loss, push


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, L, beta = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        a = np.array(data[at:at + 6 * n * L], dtype=np.float64).reshape(n, 6, L)
        at += 6 * n * L
        gm, gn, go, bm, bn, bo = (a[:, k].copy() for k in range(6))
        loss, push = push_of_pairs(gn, go, gm, bn, bo, bm, beta)
        print("%.8f" % loss)
        print(" ".join("%.8f" % p for p in push))


main()
