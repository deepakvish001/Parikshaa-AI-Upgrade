import sys
import numpy as np


def read_new_season(rows, kind, later, k):
    return np.zeros(k), np.zeros(len(later), dtype=np.int64)


def main():
    lines = sys.stdin.read().strip().split("\n")
    at = 1

    def table(count):
        nonlocal at
        block = np.array(" ".join(lines[at:at + count]).split(), dtype=np.float64).reshape(count, -1)
        at += count
        return block

    for _ in range(int(lines[0].split()[0])):
        _, _, k, d, n, m = map(int, lines[at].split())
        at += 1
        old = table(n)
        later = table(m)
        share, names = read_new_season(old[:, :d].copy(), old[:, d].astype(np.int64), later, k)
        print(" ".join("%.6f" % p for p in np.asarray(share).ravel()))
        print(*np.asarray(names).ravel().tolist())


main()
