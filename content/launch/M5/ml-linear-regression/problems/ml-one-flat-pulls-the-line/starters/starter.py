import sys
import numpy as np


def pull_and_miss(X, y):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        for part in pull_and_miss(rows[:, :-1].copy(), rows[:, -1].copy()):
            print(" ".join("%.9f" % v for v in part))


main()
