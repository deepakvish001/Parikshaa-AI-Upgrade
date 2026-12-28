import sys
import numpy as np


def blend_for_new_villages(trained, village, truth, said, said_new):
    return np.zeros(len(said_new))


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
