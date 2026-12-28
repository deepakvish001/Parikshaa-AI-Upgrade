import sys
import numpy as np


def pick_model(n, d, shapes, ks, logliks):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        shapes = data[at:at + 3 * m:3]
        ks = np.array(data[at + 1:at + 3 * m:3], dtype=np.int64)
        logliks = np.array(data[at + 2:at + 3 * m:3], dtype=np.float64)
        at += 3 * m
        best, counts, bics = pick_model(n, d, shapes, ks, logliks)
        print(int(best))
        for p, value in zip(counts, bics):
            print("%d %.6f" % (p, value))


main()
