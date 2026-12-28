import sys
import numpy as np


def why_stop(loss, slopes, tol_slope, tol_gain, patience, cap):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, d, patience, cap = (int(v) for v in data[at:at + 4])
        tol_slope, tol_gain = float(data[at + 4]), float(data[at + 5])
        at += 6
        loss = np.array(data[at:at + m], dtype=np.float64)
        at += m
        slopes = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        name, step = why_stop(loss, slopes, tol_slope, tol_gain, patience, cap)
        print(name, int(step))


main()
