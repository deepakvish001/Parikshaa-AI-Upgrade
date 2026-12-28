import sys
import numpy as np


def training_days(loss, load, price, start, limit, gap):
    return 0, []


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
