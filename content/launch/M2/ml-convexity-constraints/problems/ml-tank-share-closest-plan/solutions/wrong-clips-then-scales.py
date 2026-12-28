import sys
import numpy as np


def share_tank(V, B):
    falling = -np.sort(-V, axis=1)
    k = np.arange(1, V.shape[1] + 1)
    levels = (np.cumsum(falling, axis=1) - B[:, None]) / k
    level = levels.max(axis=1, keepdims=True)
    W = np.maximum(V, 0.0)
    total = W.sum(axis=1, keepdims=True)
    even = np.repeat(B[:, None] / V.shape[1], V.shape[1], axis=1)
    return np.where(total > 0, W * B[:, None] / np.where(total > 0, total, 1.0), even)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, d = int(data[at]), int(data[at + 1])
        at += 2
        B = np.array(data[at:at + m], dtype=np.float64)
        at += m
        V = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        W = share_tank(V, B)
        for row in W:
            print(" ".join("%.9f" % x for x in row))


main()
