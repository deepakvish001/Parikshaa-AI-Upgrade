import sys
import numpy as np


def pick_model(n, d, shapes, ks, logliks):
    shapes = np.array(shapes)
    half = d * (d + 1) // 2
    spread = np.where(shapes == "spherical", ks, 0)
    spread = np.where(shapes == "diag", ks * d, spread)
    spread = np.where(shapes == "tied", ks * half, spread)
    spread = np.where(shapes == "full", ks * half, spread)
    counts = (ks - 1) + ks * d + spread
    bics = counts * np.log(n) - 2 * logliks
    best = np.lexsort((counts, bics))[0]
    return best, counts, bics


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
