import sys
import numpy as np


def average_precision(scores, fraud):
    order = np.argsort(-scores, kind="stable")
    found = np.cumsum(fraud[order])
    if found[-1] == 0:
        return 0.0
    precision = found / np.arange(1, len(found) + 1)
    recall = found / found[-1]
    return float(np.sum(np.diff(recall) * precision[1:]))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        scores = np.array(data[at:at + n], dtype=np.float64)
        at += n
        fraud = np.array(data[at:at + n], dtype=np.int64)
        at += n
        print("%.6f" % average_precision(scores, fraud))


main()
