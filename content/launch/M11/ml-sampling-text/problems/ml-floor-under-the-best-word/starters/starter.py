import sys
import numpy as np


def floor_survivors(scores, temps, floors, needs):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        rows = np.array(data[at:at + 3 * q], dtype=np.float64).reshape(q, 3)
        at += 3 * q
        counts, lowest = floor_survivors(scores, rows[:, 0].copy(), rows[:, 1].copy(), rows[:, 2].astype(np.int64))
        for r in range(q):
            out.append("%d %.6f" % (counts[r], lowest[r]))
    print("\n".join(out))


main()
