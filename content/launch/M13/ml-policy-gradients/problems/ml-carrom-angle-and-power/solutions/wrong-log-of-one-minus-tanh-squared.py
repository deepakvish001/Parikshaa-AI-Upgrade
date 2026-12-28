import sys
import numpy as np


def shot_odds(raw, mean, rho, half, low, high):
    log_s = np.clip(rho, low, high)
    z = (raw - mean) * np.exp(-log_s)
    size = np.abs(raw)
    np.seterr(all="ignore")
    log_slope = np.log(half) + np.log(1.0 - np.tanh(raw) ** 2)
    normal = -0.5 * z ** 2 - log_s - 0.5 * np.log(2.0 * np.pi)
    inside = (rho >= low) & (rho <= high)
    return (normal - log_slope).sum(axis=1), z * np.exp(-log_s), np.where(inside, z ** 2 - 1.0, 0.0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, low, high = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        half = np.array(data[at:at + d], dtype=np.float64)
        at += d
        cells = np.array(data[at:at + 3 * n * d], dtype=np.float64).reshape(n, 3, d)
        at += 3 * n * d
        value, by_mean, by_rho = shot_odds(cells[:, 0].copy(), cells[:, 1].copy(), cells[:, 2].copy(), half, low, high)
        for i in range(n):
            print(" ".join("%.8f" % x for x in [value[i], *by_mean[i], *by_rho[i]]))


main()
