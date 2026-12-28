import sys
import numpy as np


def lazy_gap(truth, guess):
    right = truth == guess
    kinds, place, sizes = np.unique(truth, return_inverse=True, return_counts=True)
    top = len(sizes) - 1 - int(np.argmax(sizes[::-1]))
    hits = np.bincount(place[right], minlength=len(kinds))
    balanced = (hits / sizes).mean()
    return right.mean(), kinds[top], sizes[top] / len(truth), balanced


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
