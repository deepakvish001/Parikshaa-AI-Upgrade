import sys
import numpy as np


def board_counts(ids, amounts, asked, a, b, p, w):
    return np.zeros(len(asked), dtype=np.int64), 0.0, 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, q, r, w, p = (int(v) for v in data[at:at + 5])
        at += 5
        parts = []
        for size in (n, n, q, r, r):
            parts.append(data[at:at + size])
            at += size
        got, limit, worst = board_counts(*parts, p, w)
        print(*[int(v) for v in got])
        print("%.6f %d" % (limit, worst))


main()
