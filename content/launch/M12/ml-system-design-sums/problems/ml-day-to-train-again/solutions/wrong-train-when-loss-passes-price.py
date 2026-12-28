import sys
import numpy as np


def training_days(loss, load, price, start, limit, gap):
    age, extra, total, days = start, 0, 0, []
    for d in range(len(load)):
        if age >= gap and len(days) < limit and extra + load[d] * (loss[age] - loss[0]) > price[d]:
            days.append(d)
            total += int(price[d])
            age, extra = 0, 0
        total += int(load[d] * loss[age])
        extra += int(load[d] * (loss[age] - loss[0]))
        age += 1
    return total, days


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
