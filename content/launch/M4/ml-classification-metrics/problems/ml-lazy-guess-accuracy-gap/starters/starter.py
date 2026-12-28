import sys
import numpy as np


def lazy_gap(truth, guess):
    # TODO: work out the four values
    return 0.0, 0, 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        truth = np.array(data[at:at + n], dtype=np.int64)
        at += n
        guess = np.array(data[at:at + n], dtype=np.int64)
        at += n
        acc, kind, lazy, balanced = lazy_gap(truth, guess)
        print("%.6f %d %.6f %.6f" % (acc, kind, lazy, balanced))


main()
