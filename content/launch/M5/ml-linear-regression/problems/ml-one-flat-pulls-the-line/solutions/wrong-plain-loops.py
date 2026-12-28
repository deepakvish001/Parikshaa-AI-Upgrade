import sys
import numpy as np


def pull_and_miss(X, y):
    n = len(y)
    A = np.column_stack([np.ones(n), X])
    P = np.linalg.pinv(A)
    pull, miss = np.zeros(n), np.zeros(n)
    for i in range(n):
        pull[i] = A[i] @ P[:, i]
        if pull[i] <= 1 - 1e-9:
            rest = np.arange(n) != i
            w = np.linalg.lstsq(A[rest], y[rest], rcond=None)[0]
            miss[i] = y[i] - A[i] @ w
    return pull, miss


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
