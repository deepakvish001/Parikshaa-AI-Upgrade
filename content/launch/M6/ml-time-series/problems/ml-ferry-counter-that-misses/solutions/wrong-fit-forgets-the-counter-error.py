import sys
import numpy as np


def follow_counter(readings, level0, trend0, spread, shake, bend, noise):
    F = np.array([[1.0, 1.0], [0.0, 1.0]])
    Q = np.diag([shake, bend])
    mean = np.array([level0, trend0], dtype=np.float64)
    P = spread * np.eye(2)
    levels = np.zeros(len(readings))
    variances = np.zeros(len(readings))
    fit = 0.0
    for day, y in enumerate(readings):
        if day > 0:
            mean = F @ mean
            P = F @ P @ F.T + Q
        if not np.isnan(y):
            v = y - mean[0]
            s = P[0, 0] + noise
            k = P[:, 0] / s
            mean = mean + k * v
            P = P - s * np.outer(k, k)
            r = P[0, 0] + 1e-9
            fit -= 0.5 * (np.log(2 * np.pi * r) + v * v / r)
        levels[day], variances[day] = mean[0], P[0, 0]
    return levels, variances, fit


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        numbers = [float(v) for v in data[at + 1:at + 7]]
        at += 7
        readings = np.array([np.nan if v == "-" else float(v) for v in data[at:at + n]])
        at += n
        levels, variances, fit = follow_counter(readings, *numbers)
        print(" ".join("%.7f" % v for v in levels))
        print(" ".join("%.7f" % v for v in variances))
        print("%.7f" % fit)


main()
