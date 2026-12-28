import sys
import numpy as np


def one_box(prior, hit, wrong, bad, stuck, cards, positives):
    zero = np.zeros(len(cards))
    return zero, zero, zero


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        five = [float(x) for x in data[at + 1:at + 6]]
        at += 6
        cards = np.array(data[at:at + n], dtype=np.int64)
        at += n
        positives = np.array(data[at:at + n], dtype=np.int64)
        at += n
        for row in zip(*one_box(*five, cards, positives)):
            print("%.9f %.9f %.9f" % row)


main()
