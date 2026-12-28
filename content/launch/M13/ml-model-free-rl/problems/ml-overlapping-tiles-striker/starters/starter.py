import sys
import numpy as np


def board_values(W, H, w, h, K, log, asked, alpha, gamma):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        W, H, w, h, K, n, m = (int(x) for x in data[at:at + 7])
        alpha, gamma = float(data[at + 7]), float(data[at + 8])
        at += 9
        log = np.array(data[at:at + 5 * n], dtype=np.int64).reshape(n, 5)
        at += 5 * n
        asked = np.array(data[at:at + 2 * m], dtype=np.int64).reshape(m, 2)
        at += 2 * m
        values, counts = board_values(W, H, w, h, K, log, asked, alpha, gamma)
        for v, c in zip(values, counts):
            print("%.6f %d" % (v, c))


main()
