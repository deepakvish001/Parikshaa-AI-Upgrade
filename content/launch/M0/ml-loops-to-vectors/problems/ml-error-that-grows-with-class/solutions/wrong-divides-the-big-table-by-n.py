import sys
import numpy as np


def mean_squared_error(guess, truth):
    gap = guess - truth
    return (gap ** 2).sum() / len(truth)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        guess = np.array(data[at:at + n], dtype=np.float64).reshape(n, 1)
        at += n
        truth = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print("%.6f" % mean_squared_error(guess, truth))


main()
