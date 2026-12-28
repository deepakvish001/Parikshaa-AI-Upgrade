import sys
import numpy as np


def gentle_loss(guess, truth, deltas):
    miss = guess - truth
    size = np.abs(miss)
    limit = deltas[:, None]
    near = size <= limit
    loss = np.where(near, 0.5 * miss ** 2, limit * (size - 0.5 * limit))
    slope = np.where(near, miss, limit * np.sign(miss))
    return loss.mean(axis=1), slope.mean(axis=1)


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(int(lines[0])):
        guess, truth, deltas = (np.array(row.split(), dtype=np.float64) for row in lines[2 + 4 * i:5 + 4 * i])
        for pair in zip(*gentle_loss(guess, truth, deltas)):
            print("%.6f %.6f" % pair)


main()
