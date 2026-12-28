import sys
import numpy as np


def best_cut(name, pieces, scores, miss):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        v, miss = int(data[at]), int(data[at + 1])
        pieces = data[at + 2:at + 2 + v]
        scores = np.array(data[at + 2 + v:at + 2 + 2 * v], dtype=np.int64)
        name = data[at + 2 + 2 * v]
        at += 3 + 2 * v
        score, ids = best_cut(name, pieces, scores, miss)
        print(*([int(score), len(ids)] + list(ids)))


main()
