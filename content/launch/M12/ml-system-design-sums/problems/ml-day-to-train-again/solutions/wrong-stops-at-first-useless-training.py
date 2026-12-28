import sys
import numpy as np


def training_days(loss, load, price, start, limit, gap):
    n = len(load)
    far = np.int64(1) << 60
    day = np.arange(n)
    age = day[None, :] - day[:, None]
    lost = np.cumsum(np.where(age >= 0, load[None, :] * loss[np.maximum(age, 0)], 0), axis=1)
    before = np.concatenate((np.zeros((n, 1), dtype=np.int64), lost[:, :-1]), axis=1)
    step = np.where(age >= gap, before + price[None, :], far)
    old = np.concatenate(([0], np.cumsum(load * loss[start:start + n])))
    first = np.where(day + start >= gap, old[:-1] + price, far)
    after = [lost[:, -1]]
    choice = [None]
    best, plan = int(old[-1]), 0
    for k in range(1, limit + 1):
        whole = first + after[k - 1]
        if whole.min() >= best:
            break
        best, plan = int(whole.min()), k
        table = step + after[k - 1][None, :]
        pick = table.argmin(axis=1)
        choice.append(pick)
        after.append(np.minimum(table[day, pick], far))
    days = []
    if plan:
        days.append(int(np.argmin(first + after[plan - 1])))
        for k in range(plan - 1, 0, -1):
            days.append(int(choice[k][days[-1]]))
    return best, days


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, start, limit, gap = map(int, data[at:at + 4])
        at += 4
        loss = np.array(data[at:at + n + start], dtype=np.int64)
        at += n + start
        load = np.array(data[at:at + n], dtype=np.int64)
        at += n
        price = np.array(data[at:at + n], dtype=np.int64)
        at += n
        total, days = training_days(loss, load, price, start, limit, gap)
        print(*[total, len(days)] + list(days))


main()
