import sys
import numpy as np


def future_rounds(day, use, first, window, gap, horizon):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, first, window, gap, horizon = (int(x) for x in data[at:at + 5])
        at += 5
        day = data[at:at + n].copy()
        use = data[at + n:at + 2 * n].copy()
        at += 2 * n
        train, test, drift = future_rounds(day, use, first, window, gap, horizon)
        print(" ".join(str(int(x)) for x in train))
        print(" ".join(str(int(x)) for x in test))
        print(" ".join("%.6f" % x for x in drift))


main()
