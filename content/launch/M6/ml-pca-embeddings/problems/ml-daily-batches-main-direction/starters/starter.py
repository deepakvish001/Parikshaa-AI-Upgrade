import sys
import numpy as np


def add_day(n, mean, S, day):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, days = int(data[at]), int(data[at + 1])
        at += 2
        n, mean, S = 0, np.zeros(d), np.zeros((d, d))
        for _ in range(days):
            b = int(data[at])
            at += 1
            day = np.array(data[at:at + b * d], dtype=np.float64).reshape(b, d)
            at += b * d
            given = mean, S, day
            kept = [x.copy() for x in given]
            n, mean, S, share, direction = add_day(n, mean, S, day)
            if not all(np.array_equal(x, y) for x, y in zip(given, kept)):
                print("input changed")
            print(" ".join("%.6f" % x for x in [share] + list(direction)))
        print(" ".join("%.6f" % x for x in mean))


main()
