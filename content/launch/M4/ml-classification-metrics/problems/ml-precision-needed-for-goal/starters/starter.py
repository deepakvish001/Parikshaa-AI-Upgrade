import sys
import numpy as np


def precision_needed(recall, beta, target):
    # TODO: solve the formula for the precision, then code it
    return np.zeros(len(recall))


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        rows = np.array(data[at:at + 3 * n], dtype=np.float64).reshape(n, 3)
        at += 3 * n
        answers = precision_needed(rows[:, 0].copy(), rows[:, 1].copy(), rows[:, 2].copy())
        out.extend("%.6f" % p for p in answers)
    print("\n".join(out))


main()
