import sys
import numpy as np


def paired_rain(Z, mean, cov):
    # This program is broken: find what is wrong and repair it.
    d = len(mean)
    L = np.zeros((d, d))
    for j in range(d):
        left = cov[j:, j] - L[j:, :j] @ L[j, :j]
        L[j:, j] = left / np.sqrt(left[0])
    return mean + Z @ L


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        mean = np.array(data[at:at + d], dtype=np.float64)
        at += d
        cov = np.array(data[at:at + d * d], dtype=np.float64).reshape(d, d)
        at += d * d
        Z = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        print("\n".join(" ".join("%.6f" % x for x in row) for row in paired_rain(Z, mean, cov)))


main()
