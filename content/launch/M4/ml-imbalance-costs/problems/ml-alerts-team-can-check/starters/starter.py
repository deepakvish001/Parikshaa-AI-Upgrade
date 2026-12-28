import sys
import numpy as np


def checked_by_team(day, score, fraud, amount, budget):
    return 0.0, 0.0, 0.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, budget = int(data[at]), int(data[at + 1])
        at += 2
        day, score, fraud, amount = data[at:at + 4 * n].reshape(4, n)
        at += 4 * n
        found = checked_by_team(day.astype(np.int64), score, fraud.astype(np.int64), amount.astype(np.int64), budget)
        print("%.6f %.6f %.6f" % found)


main()
