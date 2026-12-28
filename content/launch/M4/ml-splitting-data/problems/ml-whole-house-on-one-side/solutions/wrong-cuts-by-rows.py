import sys
import numpy as np


def split_houses(house, order, percent):
    n = len(house)
    sorter = np.argsort(order)
    turn = sorter[np.searchsorted(order, house, sorter=sorter)]
    rows = np.argsort(turn, kind="stable")
    need = min((percent * n + 99) // 100, n - 1)
    return np.sort(rows[need:]), np.sort(rows[:need])


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, h, percent = (int(x) for x in data[at:at + 3])
        at += 3
        house = data[at:at + n]
        at += n
        order = data[at:at + h]
        at += h
        train, test = split_houses(house, order, percent)
        print(len(train), len(test))
        print(" ".join(map(str, np.asarray(train).tolist())))
        print(" ".join(map(str, np.asarray(test).tolist())))


main()
