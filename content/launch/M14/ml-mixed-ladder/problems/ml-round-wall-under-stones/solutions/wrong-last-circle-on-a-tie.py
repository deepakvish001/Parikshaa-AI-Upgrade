import sys
import numpy as np


def find_wall(stones, triples, slack, widest):
    most, winners = 0, None
    for i, j, k in triples:
        away = stones - stones[i]
        u, v = away[j], away[k]
        cross = 2 * int(u[0] * v[1] - u[1] * v[0])
        if cross == 0:
            continue
        uu, vv = int(u @ u), int(v @ v)
        cx = (uu * int(v[1]) - vv * int(u[1])) / cross
        cy = (vv * int(u[0]) - uu * int(v[0])) / cross
        r = np.hypot(cx, cy)
        if r > widest:
            continue
        near = np.abs(np.hypot(away[:, 0] - cx, away[:, 1] - cy) - r) <= slack
        size = int(np.count_nonzero(near))
        if size >= most:
            most, winners = size, near
    if winners is None:
        return 0.0, 0.0, 0.0, 0
    pts = stones[winners].astype(np.float64)
    mid = pts.mean(axis=0)
    pts = pts - mid
    z = (pts ** 2).sum(axis=1)
    table = np.column_stack((2 * pts, np.ones(len(pts))))
    a, b, q = np.linalg.lstsq(table, z, rcond=None)[0]
    return a + mid[0], b + mid[1], np.sqrt(q + a * a + b * b), most


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, slack, widest = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        stones = np.array(data[at:at + 2 * n], dtype=np.int64).reshape(n, 2)
        at += 2 * n
        triples = np.array(data[at:at + 3 * m], dtype=np.int64).reshape(m, 3)
        at += 3 * m
        print("%.6f %.6f %.6f %d" % find_wall(stones, triples, slack, widest))


main()
