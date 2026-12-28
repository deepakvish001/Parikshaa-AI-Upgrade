import sys
import numpy as np


def guess_sizes(chances, lengths):
    surprise = -np.log(chances)
    starts = np.cumsum(lengths) - lengths
    sums = np.add.reduceat(surprise, starts)
    with np.errstate(divide="ignore"):
        each = (1 / np.multiply.reduceat(chances, starts)) ** (1 / lengths)
    whole = np.exp(sums.sum() / lengths.sum())
    return each, whole


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m = int(data[at])
        lengths = np.array(data[at + 1:at + 1 + m], dtype=np.int64)
        at += 1 + m
        n = int(lengths.sum())
        chances = np.array(data[at:at + n], dtype=np.float64)
        at += n
        each, whole = guess_sizes(chances, lengths)
        print(" ".join("%.9f" % x for x in each))
        print("%.9f" % whole)


main()
