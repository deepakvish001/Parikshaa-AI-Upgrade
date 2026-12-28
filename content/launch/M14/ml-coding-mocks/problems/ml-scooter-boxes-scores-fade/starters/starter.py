import sys
import numpy as np


def fade_and_pick(boxes, scores, mode, value, floor, keep):
    return [], []


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, mode, value, floor, keep = int(data[at]), data[at + 1], float(data[at + 2]), float(data[at + 3]), int(data[at + 4])
        at += 5
        rows = np.array(data[at:at + 5 * n], dtype=np.float64).reshape(n, 5)
        at += 5 * n
        picked, noted = fade_and_pick(rows[:, :4].astype(np.int64), rows[:, 4].copy(), mode, value, floor, keep)
        print(len(picked))
        for i, s in zip(picked, noted):
            print("%d %.6f" % (i, s))


main()
