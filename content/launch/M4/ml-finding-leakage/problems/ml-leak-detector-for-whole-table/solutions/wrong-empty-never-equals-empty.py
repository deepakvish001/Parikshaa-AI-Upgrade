import sys
import numpy as np


def leak_report(train, y, test, bar):
    n, d = train.shape

    def strength(numbers, group):
        ones = int(group.sum())
        zeros = len(group) - ones
        if ones == 0 or zeros == 0:
            return 0.5
        kinds, place = np.unique(numbers, return_inverse=True)
        up = np.bincount(place, weights=group, minlength=len(kinds))
        low = np.bincount(place, weights=1 - group, minlength=len(kinds))
        below = np.cumsum(low) - low
        p = float((up * (below + low / 2)).sum()) / (ones * zeros)
        return max(p, 1 - p)

    gap = np.isnan(train)
    value_power, gap_power = np.zeros(d), np.zeros(d)
    code = np.zeros(d, dtype=np.int64)
    for j in range(d):
        there = ~gap[:, j]
        numbers = train[there, j]
        value_power[j] = strength(numbers, y[there])
        gap_power[j] = strength(gap[:, j].astype(np.int64), y)
        if value_power[j] >= bar - 1e-9:
            code[j] = 1
        elif gap_power[j] >= bar - 1e-9:
            code[j] = 2
        elif there.all() and (numbers == np.floor(numbers)).all() and len(np.unique(numbers)) == n:
            code[j] = 3
    rows = np.vstack([train, test])
    rows = np.where(np.isnan(rows), 1e18, rows)
    name = np.unique(rows, axis=0, return_inverse=True)[1].reshape(-1)
    shared = int((np.isin(name[n:], name[:n]) & ~np.isnan(test).any(axis=1)).sum())
    return value_power, gap_power, code, shared


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, u, d, bar = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        train = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        test = np.array(data[at:at + u * d], dtype=np.float64).reshape(u, d)
        at += u * d
        value, gap, code, shared = leak_report(train, y, test, bar)
        print(int(shared))
        for j in range(d):
            print("%.6f %.6f %d" % (value[j], gap[j], code[j]))


main()
