import sys
import numpy as np


def fit_score(shoppers, group):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        shoppers = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        group = np.array(data[at:at + n], dtype=np.int64)
        at += n
        mean, per = fit_score(shoppers, group)
        print("%.6f" % mean)
        print(" ".join("%.6f" % v for v in per))


main()
