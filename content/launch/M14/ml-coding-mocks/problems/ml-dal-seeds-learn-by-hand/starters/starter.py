import sys
import numpy as np


def train_sorter(x, y, w1, b1, w2, b2, rate, lam, steps):
    return np.zeros(steps + 1), 0.0


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols):
        nonlocal at
        block = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return block

    for _ in range(int(data[0])):
        n, d, h, c, steps = (int(v) for v in data[at:at + 5])
        rate, lam = float(data[at + 5]), float(data[at + 6])
        at += 7
        x = take(n, d)
        y = take(1, n)[0].astype(np.int64)
        w1, b1 = take(d, h), take(1, h)[0]
        w2, b2 = take(h, c), take(1, c)[0]
        losses, share = train_sorter(x, y, w1, b1, w2, b2, rate, lam, steps)
        print(" ".join("%.6f" % v for v in losses))
        print("%.6f" % share)


main()
