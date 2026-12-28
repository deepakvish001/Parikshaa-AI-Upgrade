import sys
import numpy as np


def lucky_gap(a, b):
    if len(a) > len(b):
        a, b = b, a
    k = len(a)
    plants = np.concatenate((a, b)).tolist()
    n, total = len(plants), sum(plants)
    ways = np.zeros((k + 1, total + 1), dtype=np.int64)
    ways[0, 0] = 1
    for h in plants:
        ways[1:, h:] += ways[:-1, :total + 1 - h].copy()
    sums = np.arange(total + 1)
    side = 1 if int(a.sum()) * n >= total * k else -1
    gap = side * (sums * n - total * k)
    real = side * (int(a.sum()) * n - total * k)
    hits = int(ways[k][gap >= real].sum())
    return hits, hits / int(ways[k].sum())


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        na, nb = int(data[at]), int(data[at + 1])
        at += 2
        a, b = data[at:at + na], data[at + na:at + na + nb]
        at += na + nb
        hits, share = lucky_gap(a, b)
        print("%d %.6f" % (hits, share))


main()
