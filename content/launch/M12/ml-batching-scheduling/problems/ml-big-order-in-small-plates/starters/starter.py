import sys
import numpy as np


def small_plates(arrive, prompt, need, budget, a, c):
    return np.zeros(len(arrive), dtype=np.int64), 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, budget, a, c = [int(x) for x in data[at:at + 4]]
        at += 4
        rows = data[at:at + 3 * n].reshape(-1, 3)
        at += 3 * n
        first, gap = small_plates(rows[:, 0].copy(), rows[:, 1].copy(), rows[:, 2].copy(), budget, a, c)
        print(" ".join("%d" % x for x in first))
        print("%d" % gap)


main()
