import sys
import numpy as np


def lost_colours(known, colours, asked, peg):
    a, b = known - peg, asked - peg

    def far(p, q):
        return np.abs(np.hypot(p[:, 0], p[:, 1])[:, None] - np.hypot(q[:, 0], q[:, 1])[None, :])

    def way(p, q):
        d = np.abs(np.arctan2(p[:, 1], p[:, 0])[:, None] - np.arctan2(q[:, 1], q[:, 0])[None, :])
        return np.minimum(d, 2 * np.pi - d)

    best, answer = None, None
    def floor(p, q):
        return np.hypot(p[:, None, 0] - q[None, :, 0], p[:, None, 1] - q[None, :, 1])

    for gap in (floor,):
        d = gap(a, a)
        np.fill_diagonal(d, np.inf)
        wrong = np.count_nonzero(colours[d.argmin(axis=1)] != colours)
        if best is None or wrong < best:
            best, answer = wrong, colours[gap(b, a).argmin(axis=1)]
    return answer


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
