import sys
import numpy as np


def best_of_few(X, y, order, m):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, p, m = (int(v) for v in data[at:at + 3])
        at += 3
        X = data[at:at + n * p].reshape(n, p).copy()
        at += n * p
        y = data[at:at + n].copy()
        at += n
        order = data[at:at + p].astype(np.int64)
        at += p
        f, cut, fall, turned = best_of_few(X, y, order, m)
        print("%d %.6f %.6f %d" % (f, cut, fall, turned))


main()
