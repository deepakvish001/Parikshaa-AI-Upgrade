import sys
import numpy as np


def percent_marks(got, out_of, bonus):
    percent = 100 * (got + bonus) / out_of
    return np.minimum(percent, 100)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, bonus = int(data[at]), int(data[at + 1])
        at += 2
        got = np.array(data[at:at + n], dtype=np.float64)
        at += n
        out_of = np.array(data[at:at + n], dtype=np.int64)
        at += n
        print(" ".join("%.6f" % p for p in percent_marks(got, out_of, bonus)))


main()
