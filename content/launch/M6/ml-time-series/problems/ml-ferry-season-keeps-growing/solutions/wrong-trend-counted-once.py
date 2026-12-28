import sys
import numpy as np


def season_ahead(counts, m, alpha, beta, gamma, steps):
    n = counts.shape[1]
    level = counts[:, :m].mean(axis=1)
    trend = (counts[:, m:2 * m].mean(axis=1) - level) / m
    factor = counts[:, :m] / level[:, None]
    miss = np.zeros(counts.shape[0])
    for t in range(m, n):
        i = t % m
        y = counts[:, t]
        hope = level + trend
        miss += np.abs(y - hope * factor[:, i])
        new = alpha * y / factor[:, i] + (1 - alpha) * hope
        trend = beta * (new - level) + (1 - beta) * trend
        level = new
        factor[:, i] = gamma * y / level + (1 - gamma) * factor[:, i]
    h = np.arange(1, steps + 1)
    ahead = (level[:, None] + trend[:, None] * np.ones(steps)) * factor[:, (n - 1 + h) % m]
    return ahead, miss / (n - m)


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
