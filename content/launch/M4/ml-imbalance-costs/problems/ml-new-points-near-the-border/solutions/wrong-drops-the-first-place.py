import sys
import numpy as np


def border_points(rows, sick, k, pick, gap):
    n, d = rows.shape
    ill = np.flatnonzero(sick == 1)
    x = rows.astype(np.float64)
    length = (x * x).sum(axis=1)
    dist = length[ill][:, None] + length[None, :] - 2.0 * (x[ill] @ x.T)
    key = np.rint(dist).astype(np.int64) * n + np.arange(n)
    key[np.arange(len(ill)), ill] = np.iinfo(np.int64).max
    near = np.argsort(np.rint(dist), axis=1, kind="stable")[:, 1:k + 1]
    healthy = (sick[near] == 0).sum(axis=1)
    chosen = np.flatnonzero((2 * healthy >= k) & (healthy < k))
    seeds = ill[chosen]
    if len(seeds) == 0:
        return seeds, np.zeros((0, d))
    q = min(k, len(ill) - 1)
    mates = ill[np.argsort(key[chosen][:, ill], axis=1)[:, :q]]
    turn = np.arange(len(pick)) % len(seeds)
    start = x[seeds[turn]]
    end = x[mates[turn, pick % q]]
    return seeds, start + gap[:, None] / 100.0 * (end - start)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, k, m = (int(v) for v in data[at:at + 4])
        at += 4
        table = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        pick = data[at:at + m].copy()
        gap = data[at + m:at + 2 * m].copy()
        at += 2 * m
        seeds, made = border_points(table[:, :d].copy(), table[:, d].copy(), k, pick, gap)
        print(*([len(seeds)] + [int(s) for s in seeds]))
        for row in made:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
