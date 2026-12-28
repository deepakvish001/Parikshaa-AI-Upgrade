import sys
import numpy as np


def after_the_change(w, p, change):
    times = np.exp(change @ w)
    won = p * times
    odds = won / (1 - p)
    return times, odds / (1 + odds)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        p = np.array(data[at:at + n], dtype=np.float64)
        at += n
        change = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        times, new = after_the_change(w, p, change)
        for a, b in zip(times, new):
            print("%.9f %.9f" % (a, b))


main()
