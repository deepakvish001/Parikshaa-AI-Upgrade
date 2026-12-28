import sys
import numpy as np


def relay_order(shirts, u):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        shirts = np.array(data[at:at + n], dtype=np.int64)
        at += n
        u = np.array(data[at:at + n - 1], dtype=np.float64)
        at += n - 1
        before = shirts.copy()
        order = relay_order(shirts, u)
        if np.array_equal(shirts, before):
            print(" ".join("%d" % x for x in order))
        else:
            print("shirts changed")


main()
