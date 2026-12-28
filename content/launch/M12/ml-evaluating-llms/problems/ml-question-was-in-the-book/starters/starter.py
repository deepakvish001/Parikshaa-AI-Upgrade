import sys
import numpy as np


def seen_before(text, page, asks, owner, right, n, line):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        m, w, q, n, line = (int(x) for x in data[at:at + 5])
        at += 5
        rows = []
        for size in (m, m, w, w, q):
            rows.append(data[at:at + size].copy())
            at += size
        text, page, asks, owner, right = rows
        shares, clean, dirty = seen_before(text, page, asks, owner, right, n, line)
        print(" ".join("%.6f" % s for s in shares))
        print("%.6f %.6f" % (clean, dirty))


main()
