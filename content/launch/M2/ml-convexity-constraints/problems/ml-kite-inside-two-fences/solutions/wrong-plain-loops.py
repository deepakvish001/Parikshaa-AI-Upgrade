import sys
import numpy as np


def bring_inside(P, lo, hi, c, r):
    n, d = P.shape
    box, ball = np.zeros((n, d)), np.zeros((n, d))
    box_move, ball_move = np.zeros(n), np.zeros(n)
    lo, hi, c = lo.tolist(), hi.tolist(), c.tolist()
    for i, p in enumerate(P.tolist()):
        z = [min(max(v, a), b) for v, a, b in zip(p, lo, hi)]
        box[i] = z
        box_move[i] = sum((u - v) ** 2 for u, v in zip(p, z)) ** 0.5
        far = sum((u - v) ** 2 for u, v in zip(p, c)) ** 0.5
        if far > r:
            ball[i] = [b + (v - b) * r / far for v, b in zip(p, c)]
            ball_move[i] = far - r
        else:
            ball[i] = p
    return box, box_move, ball, ball_move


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
