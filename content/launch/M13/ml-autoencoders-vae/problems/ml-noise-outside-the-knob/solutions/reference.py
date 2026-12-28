import sys
import numpy as np


def loss_slope(z, A, X):
    """The slope of the loss by z, in the shape of z."""
    return (z @ A - X) @ A.T


def draw_and_send_back(mu, logvar, eps, A, X):
    sigma = np.exp(0.5 * logvar)
    z = mu + sigma * eps
    slope = loss_slope(z, A, X)
    by_mean = slope.mean(axis=0)
    by_log = (slope * 0.5 * sigma * eps).mean(axis=0)
    return z, by_mean, by_log


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        part = np.array(data[at:at + rows * cols], dtype=np.float64)
        at += rows * cols
        return part.reshape(rows, cols)

    for _ in range(int(data[0])):
        S, n, k, d = (int(v) for v in data[at:at + 4])
        at += 4
        mu, logvar = table(n, k), table(n, k)
        eps = table(S * n, k).reshape(S, n, k)
        A, X = table(k, d), table(n, d)
        z, by_mean, by_log = draw_and_send_back(mu, logvar, eps, A, X)
        for part in (z.reshape(S * n, k), by_mean, by_log):
            for row in part:
                print(" ".join("%.6f" % v for v in row))


main()
