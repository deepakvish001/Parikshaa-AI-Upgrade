import sys
import numpy as np


def fair_means(values, log_fair, log_borrowed):
    logs = log_borrowed - log_fair
    logs = np.where(np.isinf(logs), -np.inf, logs)
    weights = np.exp(logs - logs.max())
    total = weights.sum()
    return values @ weights / total, total ** 2 / (weights ** 2).sum()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, n = int(data[at]), int(data[at + 1])
        at += 2
        table = np.array(data[at:at + (k + 2) * n], dtype=np.float64).reshape(k + 2, n)
        at += (k + 2) * n
        means, games = fair_means(table[2:], table[0], table[1])
        print(" ".join("%.9f" % x for x in [games] + list(means)))


main()
