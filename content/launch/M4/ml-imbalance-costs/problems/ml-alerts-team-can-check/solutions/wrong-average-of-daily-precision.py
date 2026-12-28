import sys
import numpy as np


def checked_by_team(day, score, fraud, amount, budget):
    order = np.lexsort((-score, day))
    d = day[order]
    place = np.arange(len(d))
    new_day = np.append(True, d[1:] != d[:-1])
    start = np.maximum.accumulate(np.where(new_day, place, 0))
    checked = order[place - start < budget]
    caught = fraud[checked].sum()
    total = fraud.sum()
    if total == 0:
        return 0.0, 0.0, 0.0
    money = fraud * amount
    code = np.unique(day[checked], return_inverse=True)[1]
    daily = np.bincount(code, weights=fraud[checked]) / np.bincount(code)
    return daily.mean(), caught / total, money[checked].sum() / money.sum()


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, budget = int(data[at]), int(data[at + 1])
        at += 2
        day, score, fraud, amount = data[at:at + 4 * n].reshape(4, n)
        at += 4 * n
        found = checked_by_team(day.astype(np.int64), score, fraud.astype(np.int64), amount.astype(np.int64), budget)
        print("%.6f %.6f %.6f" % found)


main()
