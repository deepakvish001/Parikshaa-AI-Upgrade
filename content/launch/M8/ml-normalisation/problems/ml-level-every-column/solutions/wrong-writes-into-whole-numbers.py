import sys
import numpy as np


def level_columns(x, gamma, beta, eps):
    mean = x.mean(axis=0)
    var = ((x - mean) ** 2).mean(axis=0)
    y = x.copy()
    y[:] = gamma * (x - mean) / np.sqrt(var + eps) + beta
    return y, mean, var


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, D, eps = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        gamma = np.array(data[at:at + D], dtype=np.float64)
        beta = np.array(data[at + D:at + 2 * D], dtype=np.float64)
        at += 2 * D
        x = np.array(data[at:at + N * D], dtype=np.int64).reshape(N, D)
        at += N * D
        y, mean, var = level_columns(x, gamma, beta, eps)
        print(" ".join("%.7f" % v for v in np.reshape(mean, D)))
        print(" ".join("%.7f" % v for v in np.reshape(var, D)))
        for row in np.reshape(y, (N, D)):
            print(" ".join("%.7f" % v for v in row))


main()
