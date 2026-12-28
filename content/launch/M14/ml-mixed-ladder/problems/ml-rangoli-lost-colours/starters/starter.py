import sys
import numpy as np


def lost_colours(known, colours, asked, peg):
    return np.zeros(len(asked), dtype=np.int64)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        peg = np.array(data[at + 2:at + 4], dtype=np.float64)
        at += 4
        rows = np.array(data[at:at + 3 * n], dtype=np.float64).reshape(n, 3)
        at += 3 * n
        asked = np.array(data[at:at + 2 * m], dtype=np.float64).reshape(m, 2)
        at += 2 * m
        out = lost_colours(rows[:, :2].copy(), rows[:, 2].astype(np.int64), asked, peg)
        print(*[int(c) for c in out])


main()
