import sys
import numpy as np


def who_is_heard(n, seats, gaps):
    place = np.arange(n)
    whole = np.eye(n)
    for k, g in zip(seats, gaps):
        layer = np.zeros((n, n))
        for back in range(0, min(k * g, n), g):
            layer[place[back:], place[back:] - back] = 1.0
        whole = (layer / layer.sum(axis=1, keepdims=True)) @ whole
    return int(np.count_nonzero(whole[n - 1])), 100.0 * whole[n - 1]
    share = np.zeros(n)
    share[n - 1] = 1.0
    for k, g in zip(seats[::-1], gaps[::-1]):
        part = share / np.minimum(k, place // g + 1)
        share = np.zeros(n)
        for back in range(0, min(k * g, n), g):
            share[:n - back] += part[back:]
    return int(np.count_nonzero(share)), 100.0 * share


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, L = int(data[at]), int(data[at + 1])
        at += 2
        seats = data[at:at + L]
        at += L
        gaps = data[at:at + L]
        at += L
        heard, shares = who_is_heard(n, seats, gaps)
        print(int(heard))
        print(" ".join("%.8f" % v for v in shares))


main()
