import sys
import numpy as np


def pick_penalty(X, y, fold, lams):
    # TODO: your code here
    return np.zeros(len(lams)), lams[0], 0.0, lams[0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, K, L = (int(v) for v in data[at:at + 4])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        fold = np.array(data[at:at + n], dtype=np.int64)
        at += n
        lams = np.array(data[at:at + L], dtype=np.float64)
        at += L
        means, best, error, chosen = pick_penalty(X, y, fold, lams)
        print(" ".join("%.9f" % v for v in means))
        print("%.9f %.9f %.9f" % (best, error, chosen))


main()
