import sys
import numpy as np


def alarm_report(alarms, truth):
    caught = (alarms * truth).sum(axis=1).astype(float)
    rings = alarms.sum(axis=1).astype(float)
    frauds = np.full(len(caught), float(truth.sum()))
    precision = np.divide(caught, rings, out=np.zeros_like(caught), where=rings > 0)
    recall = np.divide(caught, frauds, out=np.zeros_like(caught), where=frauds > 0)
    recall = np.where(frauds > 0, recall, 1.0)
    both = precision + recall
    f1 = np.divide(2 * precision * recall, both, out=np.zeros_like(caught), where=both > 0)
    return np.column_stack((precision, recall, f1))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        r, n = int(data[at]), int(data[at + 1])
        at += 2
        truth = data[at:at + n].copy()
        at += n
        alarms = data[at:at + r * n].reshape(r, n).copy()
        at += r * n
        for row in alarm_report(alarms, truth):
            out.append("%.6f %.6f %.6f" % (row[0], row[1], row[2]))
    print("\n".join(out))


main()
