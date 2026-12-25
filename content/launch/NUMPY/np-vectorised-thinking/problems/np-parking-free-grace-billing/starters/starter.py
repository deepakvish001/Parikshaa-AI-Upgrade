import sys
import numpy as np


def paid_minutes(come, go, g, a, b):
    # return one total for every question
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(data[0]):
        n, q, g = data[at:at + 3].tolist()
        at += 3
        come = data[at:at + n]
        go = data[at + n:at + 2 * n]
        at += 2 * n
        a = data[at:at + q]
        b = data[at + q:at + 2 * q]
        at += 2 * q
        print("\n".join(map(str, paid_minutes(come, go, g, a, b).tolist())))


main()
