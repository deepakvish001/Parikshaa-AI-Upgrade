import sys
import numpy as np

Z = -6 + np.arange(1201) / 100
V = np.exp(-Z ** 2 / 2)
V = V / V.sum()


def fit_hill(people, centre, spread, m, s):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, c = int(data[at]), int(data[at + 1])
        at += 2
        towns = np.array(data[at:at + 3 * k], dtype=np.float64).reshape(k, 3)
        at += 3 * k
        ready = np.array(data[at:at + 2 * c], dtype=np.float64).reshape(c, 2)
        at += 2 * c
        got = fit_hill(towns[:, 0].copy(), towns[:, 1].copy(), towns[:, 2].copy(), ready[:, 0].copy(), ready[:, 1].copy())
        print("%.9f %.9f %d %.9f" % tuple(got))


main()
