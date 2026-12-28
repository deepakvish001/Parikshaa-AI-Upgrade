import sys
import numpy as np


def other_plan_earns(kind, offer, chance, money, plan):
    n, (c, k) = len(kind), plan.shape
    value = np.empty(n)
    pair = kind * k + offer
    for half in (0, 1):
        there = pair[1 - half::2]
        cash = money[1 - half::2]
        count = np.bincount(there, minlength=c * k)
        total = np.bincount(there, weights=cash, minlength=c * k)
        table = np.where(count > 0, total / np.maximum(count, 1), cash.mean()).reshape(c, k)
        who, what = kind[half::2], offer[half::2]
        base = (plan * table).sum(axis=1)[who]
        ratio = plan[who, what] / chance[half::2]
        value[half::2] = base + ratio * (money[half::2] - table[who, what])
    return value.mean(), value.std(ddof=1) / np.sqrt(n)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        plan = np.array(data[at:at + c * k], dtype=np.float64).reshape(c, k)
        at += c * k
        log = np.array(data[at:at + 4 * n], dtype=np.float64).reshape(n, 4)
        at += 4 * n
        mean, error = other_plan_earns(log[:, 0].astype(np.int64), log[:, 1].astype(np.int64), log[:, 2].copy(), log[:, 3].copy(), plan)
        print("%.6f %.6f" % (mean, error))


main()
