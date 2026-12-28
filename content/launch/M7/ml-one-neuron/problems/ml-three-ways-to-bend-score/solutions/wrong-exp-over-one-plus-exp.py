import sys
import numpy as np


def bend(scores, name):
    if name == "relu":
        return np.maximum(0.0, scores)
    if name == "tanh":
        return np.tanh(scores)
    return np.exp(scores) / (1.0 + np.exp(scores))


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
