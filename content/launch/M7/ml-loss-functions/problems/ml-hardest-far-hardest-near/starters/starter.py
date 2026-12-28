import sys
import numpy as np


def hardest_triplets(points, runner, margin):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, dim, margin = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        runner = np.array(data[at:at + n], dtype=np.int64)
        at += n
        points = np.array(data[at:at + n * dim], dtype=np.float64).reshape(n, dim)
        at += n * dim
        loss, used, slope = hardest_triplets(points, runner, margin)
        print("%.8f %d" % (loss, used))
        for row in slope:
            print(" ".join("%.8f" % (v + 0.0) for v in row))


main()
