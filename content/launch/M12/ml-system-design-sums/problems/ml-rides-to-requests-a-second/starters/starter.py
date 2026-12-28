import sys
import numpy as np


def daily_load(users, copies, days, calls, size, keep, shape):
    return 0.0, 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, users, copies, days = (int(v) for v in data[at:at + 4])
        at += 4
        table = np.array(data[at:at + 27 * k], dtype=np.float64).reshape(k, 27)
        at += 27 * k
        average, busiest, disk = daily_load(users, copies, days, table[:, 0], table[:, 1].astype(np.int64), table[:, 2].astype(np.int64), table[:, 3:].astype(np.int64))
        print("%.6f %.6f %.6f" % (average, busiest, disk))


main()
