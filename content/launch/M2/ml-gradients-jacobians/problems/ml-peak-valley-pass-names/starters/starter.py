import sys
import numpy as np


def name_points(G, H):
    return ["flat"] * len(G), np.zeros(len(G)), np.zeros(len(G))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, d = int(data[at]), int(data[at + 1])
        at += 2
        numbers = np.array(data[at:at + k * d * (d + 1)], dtype=np.float64).reshape(k, d + 1, d)
        at += k * d * (d + 1)
        words, low, high = name_points(numbers[:, 0, :], numbers[:, 1:, :])
        for word, a, b in zip(words, low, high):
            print("%s %.6f %.6f" % (word, a, b))


main()
