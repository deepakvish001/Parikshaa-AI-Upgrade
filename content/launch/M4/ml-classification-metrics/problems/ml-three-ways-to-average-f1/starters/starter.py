import sys
import numpy as np


def three_f1_averages(truth, guess, k):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        truth = np.array(data[at:at + n], dtype=np.int64)
        at += n
        guess = np.array(data[at:at + n], dtype=np.int64)
        at += n
        print("%.6f %.6f %.6f" % tuple(three_f1_averages(truth, guess, k)))


main()
