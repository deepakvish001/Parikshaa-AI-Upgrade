import sys
import numpy as np


def fit_two_kinds(weight, tag, rounds, floor):
    known = tag >= 0
    part = np.stack([tag == 0, tag == 1]).astype(np.float64)

    def refit(x, p):
        size = p.sum(axis=1)
        mean = p @ x / size
        var = (p * (x - mean[:, None]) ** 2).sum(axis=1) / size
        return size / len(x), mean, np.maximum(var, floor)

    def logs(share, mean, var):
        far = (weight - mean[:, None]) ** 2 / (2 * var[:, None])
        return np.log(share)[:, None] - 0.5 * np.log(2 * np.pi * var)[:, None] - far

    fit = refit(weight[known], part[:, known])
    for _ in range(rounds):
        table = logs(*fit)
        soft = np.exp(table - np.logaddexp(table[0], table[1]))
        fit = refit(weight, np.where(known, part, soft))
    table = logs(*fit)
    own = np.where(tag == 1, table[1], table[0])
    score = np.where(known, own, np.logaddexp(table[0], table[1])).sum()
    share, mean, var = refit(weight[known], part[:, known])[0], fit[1], fit[2]
    return share[1], mean[0], var[0], mean[1], var[1], score


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rounds, floor = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        weight = np.array(data[at:at + n], dtype=np.float64)
        at += n
        tag = np.array(data[at:at + n], dtype=np.int64)
        at += n
        print("%.6f %.6f %.6f %.6f %.6f %.6f" % tuple(fit_two_kinds(weight, tag, rounds, floor)))


main()
