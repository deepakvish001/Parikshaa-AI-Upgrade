import sys
import numpy as np


def paired_rain(Z, mean, cov):
    d = len(mean)
    L = np.zeros((d, d))
    for j in range(d):
        left = cov[j:, j] - L[j:, :j] @ L[j, :j]
        if left[0] < 1e-6:
            break
        L[j:, j] = left / np.sqrt(left[0])
    return mean + Z @ L.T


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
