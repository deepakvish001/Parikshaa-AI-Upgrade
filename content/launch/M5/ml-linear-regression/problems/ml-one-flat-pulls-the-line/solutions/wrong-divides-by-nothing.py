import sys
import numpy as np


def pull_and_miss(X, y):
    Q = np.linalg.qr(np.column_stack([np.ones(len(X)), X]))[0]
    pull = (Q * Q).sum(axis=1)
    left = y - Q @ (Q.T @ y)
    alone = np.zeros(len(y), dtype=bool)
    pull = np.minimum(pull, 1 - 1e-16)
    return pull, np.where(alone, 0.0, left / np.where(alone, 1.0, 1 - pull))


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
