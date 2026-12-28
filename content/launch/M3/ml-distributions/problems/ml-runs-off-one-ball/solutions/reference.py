import sys
import numpy as np


def runs_mean_and_variance(runs, chance):
    mean = np.sum(chance * runs)
    variance = np.sum(chance * (runs - mean) ** 2)
    return mean, variance


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        at += 1
        runs = np.array(data[at:at + k], dtype=np.int64)
        at += k
        chance = np.array(data[at:at + k], dtype=np.float64)
        at += k
        mean, variance = runs_mean_and_variance(runs, chance)
        print("%.6f %.6f" % (mean, variance))


main()
