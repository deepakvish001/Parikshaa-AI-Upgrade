import sys
import numpy as np


def remember(tokens, link, moments, budget, head, shrink):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, q, budget, head, shrink = [int(x) for x in data[at:at + 5]]
        at += 5
        tokens = data[at:at + n]
        link = data[at + n:at + 2 * n]
        moments = data[at + 2 * n:at + 2 * n + q]
        at += 2 * n + q
        for row in remember(tokens, link, moments, budget, head, shrink):
            print("%d %d %d" % tuple(row))


main()
