import sys
import numpy as np


def hardest_triplets(points, runner, margin):
    slope = np.zeros_like(points)
    sq = (points ** 2).sum(axis=1)
    table = sq[:, None] + sq[None, :] - 2.0 * (points @ points.T)
    alike = runner[:, None] == runner[None, :]
    friends = alike.copy()
    np.fill_diagonal(friends, False)
    keep = np.flatnonzero(friends.any(axis=1) & ~alike.all(axis=1))
    if len(keep) == 0:
        return 0.0, 0, slope
    f = np.where(friends, table, -np.inf).argmax(axis=1)[keep]
    s = np.where(alike, np.inf, table).argmin(axis=1)[keep]
    df = np.sqrt(table[keep, f])
    ds = np.sqrt(table[keep, s])
    cost = np.maximum(0.0, df - ds + margin)
    pays = (cost > 0) / max(1, int((cost > 0).sum()))
    cost = cost[cost > 0] if (cost > 0).any() else cost
    to_f = (points[keep] - points[f]) * (pays / np.where(df > 0, df, 1.0))[:, None]
    to_s = (points[keep] - points[s]) * (pays / np.where(ds > 0, ds, 1.0))[:, None]
    np.add.at(slope, keep, to_f - to_s)
    np.subtract.at(slope, f, to_f)
    np.add.at(slope, s, to_s)
    return cost.mean(), len(keep), slope


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, dim, margin = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        runner = np.array(data[at:at + n], dtype=np.int64)
        at += n
        points = np.array(data[at:at + n * dim], dtype=np.float64).reshape(n, dim)
        at += n * dim
        loss, used, slope = hardest_triplets(points, runner, margin)
        print("%.8f %d" % (loss, used))
        for row in slope:
            print(" ".join("%.8f" % (v + 0.0) for v in row))


main()
