import sys
import numpy as np


def board_values(W, H, w, h, K, log, asked, alpha, gamma):
    k = np.arange(K)
    shift_x = k * w // K
    shift_y = (3 * k % K) * h // K
    cols = (W - 1 + w - 1) // w + 1
    rows = (H - 1 + h - 1) // h + 1

    def tiles(x, y):
        col = (x[:, None] + shift_x) // w
        row = (y[:, None] + shift_y) // h
        return (k * rows + row) * cols + col

    weight = np.zeros((K + 1) * rows * cols)
    learnt = np.zeros(len(weight), dtype=bool)
    here = tiles(log[:, 0], log[:, 1])
    there = tiles(log[:, 3], log[:, 4])
    pocket = log[:, 3] < 0
    for i in range(len(log)):
        later = 0.0 if pocket[i] else weight[there[i]].sum()
        d = log[i, 2] + gamma * later - weight[here[i]].sum()
        weight[here[i]] += alpha / K * d
    learnt = weight != 0
    ask = tiles(asked[:, 0], asked[:, 1])
    return weight[ask].sum(axis=1), learnt[ask].sum(axis=1)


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
