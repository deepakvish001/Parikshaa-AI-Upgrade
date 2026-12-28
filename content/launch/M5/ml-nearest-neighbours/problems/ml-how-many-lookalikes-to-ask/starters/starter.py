import sys
import numpy as np


def best_crowd(X, kind, C, K):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, C, K = (int(x) for x in data[at:at + 4])
        at += 4
        rows = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        k, errors = best_crowd(rows[:, :d].copy(), rows[:, d].copy(), C, K)
        print("%d %.6f" % (k, errors[k - 1] / n))
        print(*(int(e) for e in errors))


main()
