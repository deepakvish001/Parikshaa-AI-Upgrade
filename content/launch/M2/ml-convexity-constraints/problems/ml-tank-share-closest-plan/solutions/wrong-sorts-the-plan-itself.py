import sys
import numpy as np


def share_tank(V, B):
    V.sort(axis=1)
    falling = V[:, ::-1]
    k = np.arange(1, V.shape[1] + 1)
    levels = (np.cumsum(falling, axis=1) - B[:, None]) / k
    level = levels.max(axis=1, keepdims=True)
    return np.maximum(V - level, 0.0)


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
