import sys
import numpy as np


def who_is_heard(n, seats, gaps):
    return 0, np.zeros(n)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, L = int(data[at]), int(data[at + 1])
        at += 2
        seats = data[at:at + L]
        at += L
        gaps = data[at:at + L]
        at += L
        heard, shares = who_is_heard(n, seats, gaps)
        print(int(heard))
        print(" ".join("%.8f" % v for v in shares))


main()
