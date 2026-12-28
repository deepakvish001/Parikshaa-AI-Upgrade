import sys
import numpy as np


def board_losses(prices, sold, k):
    return np.zeros(k, dtype=np.int64)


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
