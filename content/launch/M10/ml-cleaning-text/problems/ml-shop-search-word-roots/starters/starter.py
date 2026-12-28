import sys
import numpy as np
from collections import Counter


def root_quality(words, groups, table, rules, m):
    return list(words), 0, 0.0, 0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, r, q, m = map(int, data[at:at + 4])
        at += 4
        words = data[at:at + 2 * n:2]
        groups = np.array(data[at + 1:at + 2 * n:2], dtype=np.int64)
        at += 2 * n
        table = dict(zip(data[at:at + 2 * r:2], data[at + 1:at + 2 * r:2]))
        at += 2 * r
        rules = [(data[at + 2 * i], data[at + 2 * i + 1].replace("-", "")) for i in range(q)]
        at += 2 * q
        roots, over, over_share, under, under_share = root_quality(words, groups, table, rules, m)
        print(" ".join(roots))
        print("%d %.6f %d %.6f" % (over, over_share, under, under_share))


main()
