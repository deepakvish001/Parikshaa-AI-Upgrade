import sys
import numpy as np


def alarm_report(alarms, truth):
    # TODO: one row for each rule: precision, recall, F1
    return np.zeros((alarms.shape[0], 3))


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
