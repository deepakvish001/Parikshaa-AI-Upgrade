import sys
import numpy as np


def reach_the_big_run(sizes, losses, big):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, big = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        sizes = np.array(data[at:at + n], dtype=np.float64)
        at += n
        losses = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        b, a, guess = reach_the_big_run(sizes, losses, float(big))
        for i in range(m):
            print("%.9e %.9e %.9e" % (b[i] + 0.0, a[i], guess[i]))


main()
