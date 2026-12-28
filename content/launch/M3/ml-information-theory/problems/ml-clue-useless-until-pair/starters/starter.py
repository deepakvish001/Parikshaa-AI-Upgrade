import sys
import numpy as np


def best_clue_pair(clues, card):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        rows = np.array(data[at:at + n * (m + 1)], dtype=np.int64).reshape(n, m + 1)
        at += n * (m + 1)
        a, b, *bits = best_clue_pair(rows[:, :m].copy(), rows[:, m].copy())
        print("%d %d" % (a, b), " ".join("%.9f" % x for x in bits))


main()
