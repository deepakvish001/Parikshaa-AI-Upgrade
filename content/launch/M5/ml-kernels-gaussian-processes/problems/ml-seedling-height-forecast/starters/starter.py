import sys
import numpy as np


def forecast_heights(X, y, gamma, lams, Q):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, q, g = (int(v) for v in data[at:at + 4])
        gamma = float(data[at + 4])
        at += 5
        lams = np.array(data[at:at + g], dtype=np.float64)
        at += g
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        Q = np.array(data[at:at + q * d], dtype=np.float64).reshape(q, d)
        at += q * d
        lam, error, heights = forecast_heights(rows[:, :d].copy(), rows[:, d].copy(), gamma, lams, Q)
        print("%.6f %.6f" % (lam, error))
        print(" ".join("%.6f" % v for v in np.asarray(heights).tolist()))


main()
