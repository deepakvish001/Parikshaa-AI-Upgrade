import sys
import numpy as np


def replay(calls, secs, cost, window, limits):
    q = len(limits)
    return ["done"] * q, np.zeros((q, 3), dtype=np.int64)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, q, window = (int(x) for x in data[at:at + 3])
        at += 3
        calls, secs, cost = data[at:at + 3 * n].reshape(3, n)
        at += 3 * n
        limits = data[at:at + 4 * q].reshape(q, 4)
        at += 4 * q
        reasons, numbers = replay(calls, secs, cost, window, limits)
        for reason, row in zip(reasons, numbers.tolist()):
            print(reason, *row)


main()
