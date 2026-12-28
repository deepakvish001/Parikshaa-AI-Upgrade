import sys
import numpy as np


def find_wall(stones, triples, slack, widest):
    return 0.0, 0.0, 0.0, 0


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
