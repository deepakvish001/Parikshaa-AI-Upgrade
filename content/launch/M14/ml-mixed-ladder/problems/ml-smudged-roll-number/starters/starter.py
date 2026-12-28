import sys
import numpy as np


def read_roll(chance, weight, m, r):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, r = [int(x) for x in data[at:at + 3]]
        at += 3
        weight = np.array(data[at:at + n], dtype=np.int64)
        at += n
        chance = np.array(data[at:at + 10 * n], dtype=np.float64).reshape(n, 10)
        at += 10 * n
        got = read_roll(chance, weight, m, r)
        if got is None:
            print("none")
        else:
            print("%s %.6f %.6f" % ("".join(str(int(d)) for d in got[0]), got[1], got[2]))


main()
