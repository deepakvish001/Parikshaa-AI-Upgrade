import sys
import numpy as np


def scaler_shift(train, test):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rows = np.array(data[at:at + (n + m) * d], dtype=np.float64).reshape(n + m, d)
        at += (n + m) * d
        shift = scaler_shift(rows[:n].copy(), rows[n:].copy())
        print(" ".join("%.6f" % x for x in shift))


main()
