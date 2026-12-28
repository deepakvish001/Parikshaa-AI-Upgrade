import sys
import numpy as np


def stop_early(X, y, step, steps):
    n, d = X.shape
    U, size, Vt = np.linalg.svd(X, full_matrices=False)
    power = size * size / n
    keep = power > 1e-9 * power[0]
    U, size, Vt, power = U[:, keep], size[keep], Vt[keep], power[keep]
    with np.errstate(divide="ignore"):
        log_left = steps * np.log1p(-np.minimum(step * power, 1.0))
    left, share = np.exp(log_left), -np.expm1(log_left)
    w = Vt.T @ (share * (U.T @ y) / size)
    return w, np.full(len(power), 1.0 / (step * steps))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, step, steps = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        w, prices = stop_early(X, y, step, steps)
        print(" ".join("%.9f" % (v + 0.0) for v in w))
        print(" ".join([str(len(prices))] + ["%.9f" % (v + 0.0) for v in prices]))


main()
