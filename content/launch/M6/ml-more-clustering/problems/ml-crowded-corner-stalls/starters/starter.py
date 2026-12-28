import sys
import numpy as np


def read_stalls(points, eps, need, start):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, eps, need, start = (int(v) for v in data[at:at + 4])
        at += 4
        points = data[at:at + 2 * n].reshape(n, 2)
        at += 2 * n
        letters, count = read_stalls(points, eps, need, start)
        print(letters, count)


main()
