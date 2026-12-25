import sys
import numpy as np


def awards(runs):
    n = runs.shape[0]
    winners = n - runs[::-1].argmax(axis=0)
    best = int(runs.sum(axis=0).argmax()) + 1
    return winners, best


def main():
    d = sys.stdin.read().split()
    p = 1
    for _ in range(int(d[0])):
        n, m = int(d[p]), int(d[p + 1])
        p += 2
        runs = np.array(d[p:p + n * m], dtype=np.int64).reshape(n, m)
        p += n * m
        winners, best = awards(runs)
        print(*np.asarray(winners).tolist())
        print(best)


main()
