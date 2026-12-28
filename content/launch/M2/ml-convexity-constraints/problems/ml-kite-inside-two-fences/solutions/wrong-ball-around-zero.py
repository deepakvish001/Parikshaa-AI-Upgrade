import sys
import numpy as np


def bring_inside(P, lo, hi, c, r):
    box = np.clip(P, lo, hi)
    box_move = np.sqrt(((P - box) ** 2).sum(axis=1))
    c = np.zeros(len(c))
    off = P - c
    far = np.sqrt((off ** 2).sum(axis=1))
    out = far > r
    factor = np.ones(len(P))
    factor[out] = r / far[out]
    off *= factor[:, None]
    off += c
    off[~out] = P[~out]
    return box, box_move, off, np.maximum(far - r, 0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n0, d, copies, r = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        lo, hi, c, step = np.array(data[at:at + 4 * d], dtype=np.float64).reshape(4, d)
        at += 4 * d
        rows = np.array(data[at:at + n0 * d], dtype=np.float64).reshape(n0, d)
        at += n0 * d
        P = (rows + np.arange(copies)[:, None, None] * step).reshape(-1, d)
        box, box_move, ball, ball_move = bring_inside(P, lo, hi, c, r)
        for k in range(n0):
            print(" ".join("%.9f" % v for v in box[k]), "%.9f" % box_move[k])
            print(" ".join("%.9f" % v for v in ball[k]), "%.9f" % ball_move[k])
        print("%.9f %.9f" % (box_move.sum(), ball_move.sum()))


main()
