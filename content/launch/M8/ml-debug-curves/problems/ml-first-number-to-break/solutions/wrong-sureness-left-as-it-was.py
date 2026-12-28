import sys
import numpy as np


def loss_and_slopes(Z, u, y):
    m = len(Z)
    rows = np.arange(m)
    s = np.log(1 + np.exp(u))
    v = s[:, None] * Z
    v = v - v.max(axis=1, keepdims=True)
    e = np.exp(v)
    total = e.sum(axis=1, keepdims=True)
    p = e / total
    loss = np.mean(np.log(total[:, 0]) - v[rows, y])

    p[rows, y] -= 1
    gate = np.exp(-np.logaddexp(0, -u))
    slope_z = s[:, None] * p / m
    slope_u = gate * (p * Z).sum(axis=1) / m
    return loss, slope_z, slope_u


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, K = int(data[at]), int(data[at + 1])
        at += 2
        block = np.array(data[at:at + m * (K + 2)], dtype=np.float64).reshape(m, K + 2)
        at += m * (K + 2)
        loss, slope_z, slope_u = loss_and_slopes(block[:, :K], block[:, K], block[:, K + 1].astype(int))
        print("%.8f" % loss)
        for a, b in zip(slope_z, slope_u):
            print(" ".join("%.8f" % x for x in a) + " %.8f" % b)


main()
