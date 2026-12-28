import sys
import numpy as np


def three_errors(W, b, g):
    size = np.abs(W)
    top = 2 ** (b - 1) - 1

    def error(big):
        scale = np.where(big > 0, big, 1.0) / top
        return float(np.mean((W - scale * np.round(W / scale)) ** 2))

    c = W.shape[1]
    starts = np.arange(0, c, g)
    blocks = np.maximum.reduceat(size, starts, axis=1)
    lengths = np.diff(np.append(starts, c))
    s = np.repeat(np.where(blocks > 0, blocks, 1.0), lengths, axis=1) / top
    miss = np.add.reduceat((W - s * np.round(W / s)) ** 2, starts, axis=1) / lengths
    return error(size.max()), error(size.max(axis=1, keepdims=True)), float(miss.mean())


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        r, c, b, g = (int(v) for v in data[at:at + 4])
        at += 4
        W = np.array(data[at:at + r * c], dtype=np.float64).reshape(r, c)
        at += r * c
        print("%.9f %.9f %.9f" % tuple(three_errors(W, b, g)))


main()
