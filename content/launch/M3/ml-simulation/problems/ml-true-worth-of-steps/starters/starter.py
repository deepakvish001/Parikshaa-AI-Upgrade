import sys
import numpy as np


def worth_of_days(F, f):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, k = int(data[at]), int(data[at + 1])
        at += 2
        f = np.array(data[at:at + k], dtype=np.float64)
        at += k
        F = np.array(data[at:at + m * k * k], dtype=np.int64).reshape(m, k, k)
        at += m * k * k
        v, c, best = worth_of_days(F, f)
        print(" ".join("%.8f" % x for x in v))
        print(" ".join("%.8f" % x for x in c))
        print(best)


main()
