import sys
import numpy as np


def least_shift_cost(times, old, new, day, later, earlier):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, day, later, earlier = (int(x) for x in data[at:at + 4])
        at += 4
        times, old, new = data[at:at + 3 * n].reshape(3, n)
        at += 3 * n
        print("%d %d" % least_shift_cost(times, old, new, day, later, earlier))


main()
