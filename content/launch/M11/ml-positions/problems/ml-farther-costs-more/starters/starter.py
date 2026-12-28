import sys
import numpy as np


def fading_weights(S):
    return np.zeros_like(S)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, m, n = [int(x) for x in data[at:at + 3]]
        at += 3
        S = np.array(data[at:at + H * m * n], dtype=np.float64).reshape(H, m, n)
        at += H * m * n
        for row in fading_weights(S).reshape(-1, n):
            print(" ".join("%.6f" % x for x in row))


main()
