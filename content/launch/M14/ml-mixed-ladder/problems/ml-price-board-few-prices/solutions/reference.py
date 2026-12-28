import sys
import numpy as np


def board_losses(prices, sold, k):
    order = np.argsort(prices, kind="stable")
    p, w = prices[order], sold[order]
    n = len(p)
    s0 = np.concatenate(([0], np.cumsum(w)))
    s1 = np.concatenate(([0], np.cumsum(w * p)))
    s2 = np.concatenate(([0], np.cumsum(w * p * p)))
    # best[c, j]: the smallest loss of the first j things with at most c prices
    best = np.zeros((k + 1, n + 1), dtype=np.int64)
    best[0, 1:] = 1 << 60
    for j in range(1, n + 1):
        low = p[:j]
        run = (s2[j] - s2[:j]) - 2 * low * (s1[j] - s1[:j]) + low * low * (s0[j] - s0[:j])
        best[1:, j] = (best[:-1, :j] + run).min(axis=1)
    return best[1:, n].copy()


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        prices = data[at:at + n].copy()
        sold = data[at + n:at + 2 * n].copy()
        at += 2 * n
        print(*[int(v) for v in board_losses(prices, sold, k)])


main()
