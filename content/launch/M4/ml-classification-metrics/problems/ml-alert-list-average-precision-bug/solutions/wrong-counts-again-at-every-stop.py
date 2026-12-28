import sys
import numpy as np


def average_precision(scores, fraud):
    total = int(fraud.sum())
    if total == 0:
        return 0.0
    mark, before = 0.0, 0.0
    for stop in sorted(set(scores.tolist()), reverse=True):
        flagged, found = 0, 0
        for i in range(len(scores)):
            if scores[i] >= stop:
                flagged += 1
                found += fraud[i]
        recall = found / total
        mark += (recall - before) * found / flagged
        before = recall
    return float(mark)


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
