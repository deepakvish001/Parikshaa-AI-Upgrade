import sys
import numpy as np


def best_question(x, y, leaf):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, leaf = (int(z) for z in data[at:at + 3])
        at += 3
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        c, h, fall = best_question(x, y, leaf)
        print("%d %.6f %.6f" % (c, h, fall))


main()
