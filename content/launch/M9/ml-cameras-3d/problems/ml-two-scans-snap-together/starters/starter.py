import sys
import numpy as np


def snap_scans(evening, morning, keep, rounds):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, keep, rounds = [int(x) for x in data[at:at + 4]]
        at += 4
        rows = np.array(data[at:at + 3 * (n + m)], dtype=np.float64).reshape(n + m, 3)
        at += 3 * (n + m)
        R, t, fits, error = snap_scans(rows[:n].copy(), rows[n:].copy(), keep, rounds)
        print(" ".join("%.6f" % x for x in np.round(R, 9).ravel() + 0.0))
        print(" ".join("%.6f" % x for x in np.round(t, 9) + 0.0))
        print("%d %.6f" % (fits, error))


main()
