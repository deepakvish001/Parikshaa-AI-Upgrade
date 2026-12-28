import sys
import numpy as np


def move_report(start, steps, low, high):
    before = start + np.cumsum(steps, axis=0) - steps
    used = np.any(before != 0, axis=1) & np.any(steps != 0, axis=1)
    before, steps = before[used], steps[used]
    if len(steps) == 0:
        return 0.0, 0
    part = np.linalg.norm(steps, axis=1) / (np.linalg.norm(before + steps, axis=1) + 1e-12)
    move = np.log10(part)
    outside = (move < low) | (move > high)
    return move.mean(), outside.sum()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, n = int(data[at]), int(data[at + 1])
        low, high = float(data[at + 2]), float(data[at + 3])
        at += 4
        for _ in range(k):
            s = int(data[at])
            at += 1
            block = np.array(data[at:at + (n + 1) * s], dtype=np.float64).reshape(n + 1, s)
            at += (n + 1) * s
            mean, outside = move_report(block[0], block[1:], low, high)
            print("%.8f %d" % (mean, outside))


main()
