import sys
import numpy as np


def chance_of_passing(x):
    return np.where(x >= 0, 1.0 / (1.0 + np.exp(-x)), np.exp(x) / (1.0 + np.exp(x)))


def main():
    np.seterr(over="raise", invalid="raise", divide="raise", under="ignore")
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, kind = int(data[at]), data[at + 1]
        at += 2
        x = np.array([float(v) for v in data[at:at + n]], dtype=np.int64 if kind == "int" else np.float64)
        at += n
        print(" ".join("%.6f" % v for v in chance_of_passing(x)))


main()
