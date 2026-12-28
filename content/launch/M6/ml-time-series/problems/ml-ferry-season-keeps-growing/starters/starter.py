import sys
import numpy as np


def season_ahead(counts, m, alpha, beta, gamma, steps):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        routes, n, m, steps = [int(v) for v in data[at:at + 4]]
        alpha, beta, gamma = [float(v) for v in data[at + 4:at + 7]]
        at += 7
        counts = np.array(data[at:at + routes * n], dtype=np.float64).reshape(routes, n)
        at += routes * n
        ahead, miss = season_ahead(counts, m, alpha, beta, gamma, steps)
        for r in range(routes):
            print(" ".join("%.7f" % v for v in ahead[r]) + " %.7f" % miss[r])


main()
