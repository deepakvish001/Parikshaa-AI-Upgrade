import sys
import numpy as np


def count_lamps(photo, level):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        rows, cols, level = (int(v) for v in data[at:at + 3])
        at += 3
        photo = data[at:at + rows * cols].reshape(rows, cols)
        at += rows * cols
        print("%d %d %.6f %.6f" % tuple(count_lamps(photo, level)))


main()
