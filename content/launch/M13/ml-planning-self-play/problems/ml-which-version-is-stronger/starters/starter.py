import sys
import numpy as np


def climb_ladder(sizes, games, K, gate):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, n, K, gate = (int(x) for x in data[at:at + 4])
        at += 4
        sizes = np.array(data[at:at + V - 1], dtype=np.int64)
        at += V - 1
        games = np.array(data[at:at + 3 * n], dtype=np.int64).reshape(n, 3)
        at += 3 * n
        ratings, champions = climb_ladder(sizes, games, K, gate)
        print(" ".join("%.6f" % x for x in ratings))
        print(" ".join(str(int(c)) for c in champions))


main()
