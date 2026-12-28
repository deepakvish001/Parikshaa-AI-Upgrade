import sys
import numpy as np


def focal_report(logits, targets, alpha, gamma, easy):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        a, c = int(data[at]), int(data[at + 1])
        alpha, gamma, easy = (float(v) for v in data[at + 2:at + 5])
        at += 5
        logits = np.array(data[at:at + a * c], dtype=np.float64).reshape(a, c)
        at += a * c
        targets = np.array(data[at:at + a * c], dtype=np.int64).reshape(a, c)
        at += a * c
        print("%.6f %.6f %.6f" % tuple(focal_report(logits, targets, alpha, gamma, easy)))


main()
