import sys
import numpy as np


def yesterday(today, start, days, betas):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, D, T = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        betas = np.array(data[at:at + T], dtype=np.float64)
        at += T
        block = np.array(data[at:at + N * (1 + 2 * D)], dtype=np.float64).reshape(N, 1 + 2 * D)
        at += N * (1 + 2 * D)
        days = block[:, 0].astype(np.int64)
        mean, var, log_var = yesterday(block[:, 1:1 + D].copy(), block[:, 1 + D:].copy(), days, betas)
        for i in range(N):
            print(" ".join("%.6f" % v for v in mean[i]))
            print("%.9e %.6f" % (var[i], log_var[i]))


main()
