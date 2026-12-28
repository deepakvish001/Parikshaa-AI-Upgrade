import sys
import numpy as np


def fading_weights(S):
    H, m, n = S.shape
    p = 1 << (H.bit_length() - 1)
    slopes = np.concatenate([
        2.0 ** (-8 * np.arange(1, p + 1) / p),
        2.0 ** (-8 * (2 * np.arange(1, H - p + 1) - 1) / (2 * p)),
    ])
    distance = np.arange(n - m, n)[:, None] - np.arange(n)
    a = S - slopes[:, None, None] * distance
    a = np.where(distance >= 0, a, -np.inf)
    e = np.exp(a - a.max(axis=2, keepdims=True))
    return e / e.sum(axis=2, keepdims=True)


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
