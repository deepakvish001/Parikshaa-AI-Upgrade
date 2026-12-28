import sys
import numpy as np


def use_drawer(Z, E, G, gamma):
    n = len(Z)
    # |z|^2 is the same for every stamp, so it cannot change the winner.
    s = np.argmin((E ** 2).sum(axis=1) - 2.0 * (Z @ E.T), axis=1)
    gap = Z - E[s]
    drawer = (gap ** 2).sum() / n
    p = np.bincount(s, minlength=len(E)) / n
    p = p[p > 0]
    busy = np.exp(-(p * np.log(p)).sum())
    for_codes = G + 2.0 * gamma / n * gap
    for_stamps = np.zeros(E.shape)
    np.add.at(for_stamps, s, -2.0 * gap)
    for_stamps /= np.maximum(np.bincount(s, minlength=len(E)), 1)[:, None]
    return s, drawer, gamma * drawer, busy, for_codes, for_stamps


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        at += rows * cols
        return np.array(data[at - rows * cols:at], dtype=np.float64).reshape(rows, cols)

    for _ in range(int(data[0])):
        n, m, k = [int(v) for v in data[at:at + 3]]
        gamma = float(data[at + 3])
        at += 4
        Z, E, G = table(n, k), table(m, k), table(n, k)
        s, drawer, loyalty, busy, for_codes, for_stamps = use_drawer(Z, E, G, gamma)
        print(" ".join(str(int(v)) for v in s))
        print("%.8f %.8f %.8f" % (drawer, loyalty, busy))
        for row in for_codes.tolist() + for_stamps.tolist():
            print(" ".join("%.8f" % v for v in row))


main()
