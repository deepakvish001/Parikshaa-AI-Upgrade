import sys
import numpy as np


def echo_forecast(load, order, steps):
    if load.min() == load.max():
        return np.zeros(order), np.zeros(order), np.full(steps, load[0])
    n = len(load)
    mean = load.mean()
    d = load - mean
    r = np.array([(d[k:] @ d[:n - k]) / (n - k) for k in range(order + 1)]) / (d @ d / n)
    i = np.arange(order)
    a = np.linalg.solve(r[np.abs(i[:, None] - i[None, :])], r[1:])
    line = np.concatenate((d[-order:], np.zeros(steps)))
    back = a[::-1]
    for s in range(steps):
        line[order + s] = back @ line[s:s + order]
    return r[1:], a, mean + line[order:]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, order, steps = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        load = np.array(data[at:at + n], dtype=np.float64)
        at += n
        for part in echo_forecast(load, order, steps):
            print(" ".join("%.6f" % v for v in part))


main()
