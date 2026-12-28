import sys
import numpy as np


def pair_loss(vecs, i, j, same, gap):
    diff = vecs[i] - vecs[j]
    d = np.sqrt((diff ** 2).sum(axis=1)) + 0.001
    short = np.maximum(0.0, gap - d)
    cost = np.where(same == 1, d ** 2, short ** 2)
    rate = np.where(same == 1, 2.0, -2.0 * short / np.where(d > 0, d, 1.0))
    g = rate[:, None] * diff / len(i)
    slope = np.zeros_like(vecs)
    np.add.at(slope, i, g)
    np.subtract.at(slope, j, g)
    return cost.mean(), slope


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, dim, m, gap = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        vecs = np.array(data[at:at + n * dim], dtype=np.float64).reshape(n, dim)
        at += n * dim
        pairs = np.array(data[at:at + 3 * m], dtype=np.int64).reshape(m, 3)
        at += 3 * m
        loss, slope = pair_loss(vecs, pairs[:, 0], pairs[:, 1], pairs[:, 2], gap)
        print("%.8f" % loss)
        for row in slope:
            print(" ".join("%.8f" % (v + 0.0) for v in row))


main()
