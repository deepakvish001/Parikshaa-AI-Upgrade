import sys
import math
import numpy as np


def fit_cut_times(known, cuts, mu, sigma, rounds):
    return mu, sigma, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rounds, mu, sigma = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        times = data[at + 4:at + 4 + n]
        at += 4 + n
        known = np.array([float(x) for x in times if x[-1] != "+"], dtype=np.float64)
        cuts = np.array([float(x[:-1]) for x in times if x[-1] == "+"], dtype=np.float64)
        print("%.6f %.6f %.6f" % tuple(fit_cut_times(known, cuts, mu, sigma, rounds)))


main()
