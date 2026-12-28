import sys
import numpy as np


def bend(scores, name):
    if name == "relu":
        return np.maximum(0.0, scores)
    if name == "tanh":
        up, down = np.exp(scores), np.exp(-scores)
        return (up - down) / (up + down)
    small = np.exp(-np.abs(scores))
    return np.where(scores >= 0, 1.0, small) / (1.0 + small)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        name, n = data[at], int(data[at + 1])
        at += 2
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print(" ".join("%.6f" % v for v in bend(scores, name)))


main()
