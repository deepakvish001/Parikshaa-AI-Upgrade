import sys
import numpy as np


def name_points(G, H):
    S = (H + H.transpose(0, 2, 1)) / 2
    bends = np.linalg.eigvalsh(S)
    low, high = bends[:, 0], bends[:, -1]
    moving = (np.abs(G) > 1e-6).any(axis=1)
    det = np.linalg.det(S)
    rules = [moving, (det > 1e-6) & (S[:, 0, 0] > 0), (det > 1e-6) & (S[:, 0, 0] < 0), det < -1e-6]
    words = np.select(rules, ["moving", "valley", "peak", "pass"], "flat")
    return words.tolist(), low, high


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
