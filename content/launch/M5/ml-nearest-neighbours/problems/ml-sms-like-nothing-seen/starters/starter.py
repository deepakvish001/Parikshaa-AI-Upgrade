import sys
import numpy as np


def ask_within(X, y, Q, r):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, d, r = (int(x) for x in data[at:at + 4])
        at += 4
        rows = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        Q = data[at:at + m * d].reshape(m, d).copy()
        at += m * d
        count, mean = ask_within(rows[:, :d].copy(), rows[:, d].copy(), Q, r)
        for c, v in zip(count, mean):
            print("%d %.6f" % (c, v))


main()
