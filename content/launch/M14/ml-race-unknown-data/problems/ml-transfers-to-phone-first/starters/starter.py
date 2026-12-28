import sys
import numpy as np


def suspicion(rows, bad, later):
    return np.zeros(len(later))


def main():
    lines = sys.stdin.read().strip().split("\n")
    at = 1

    def table(count):
        nonlocal at
        block = np.array(" ".join(lines[at:at + count]).split(), dtype=np.float64).reshape(count, -1)
        at += count
        return block

    for _ in range(int(lines[0])):
        _, _, d, n, m, _, _ = map(int, lines[at].split())
        at += 1
        old = table(n)
        later = table(m)
        out = suspicion(old[:, :d].copy(), old[:, d].astype(np.int64), later)
        print(" ".join("%.6f" % s for s in np.asarray(out).ravel()))


main()
