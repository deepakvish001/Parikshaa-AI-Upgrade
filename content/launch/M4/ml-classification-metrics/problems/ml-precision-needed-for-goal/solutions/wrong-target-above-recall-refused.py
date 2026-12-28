import sys
import numpy as np


def precision_needed(recall, beta, target):
    b2 = beta * beta
    bottom = (1 + b2) * recall - b2 * target
    open_way = bottom > 1e-12
    p = np.divide(target * recall, bottom, out=np.full(len(recall), 2.0), where=open_way)
    return np.where((p <= 1 + 1e-9) & (target <= recall), np.minimum(p, 1.0), -1.0)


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
