import sys
import numpy as np


def green_check(words, w, a, b, c, m, g):
    pass


def main():
    data = sys.stdin.buffer.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, w, a, b, c, m, g = [int(v) for v in data[at:at + 7]]
        at += 7
        words = np.array([int(v) for v in data[at:at + n]], dtype=np.int64)
        at += n
        T, G, z, start, high = green_check(words, w, a, b, c, m, g)
        print("%d %d %.6f %d %.6f" % (T, G, z, start, high))


main()
