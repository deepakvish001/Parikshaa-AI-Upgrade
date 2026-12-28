import sys
import numpy as np


def song_memory(X, h0, W, U, b):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return part

    for _ in range(int(data[0])):
        n, T, d, k = (int(v) for v in data[at:at + 4])
        at += 4
        X, h0, W, U, b = take(n, T, d), take(n, k), take(3, d, k), take(3, k, k), take(3, k)
        h, opened = song_memory(X, h0, W, U, b)
        table = np.column_stack([np.asarray(h).reshape(n, k), np.asarray(opened).reshape(n)])
        for row in table:
            print(" ".join("%.6f" % v for v in row))


main()
