import sys
import numpy as np


def smallest_weights(X, y):
    d = X.shape[1]
    return 0, np.zeros(d), np.zeros(d, dtype=int)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        rank, w, fixed = smallest_weights(rows[:, :-1].copy(), rows[:, -1].copy())
        print(int(rank))
        print(" ".join("%.9f" % v for v in w))
        print(" ".join("%d" % v for v in fixed))


main()
