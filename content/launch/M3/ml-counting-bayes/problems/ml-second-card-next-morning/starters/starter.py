import sys
import numpy as np


def after_cards(prior, hit, wrong, cards, positives):
    return np.zeros(len(cards)), np.zeros(len(cards))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        prior, hit, wrong = (float(x) for x in data[at + 1:at + 4])
        at += 4
        cards = np.array(data[at:at + n], dtype=np.int64)
        at += n
        positives = np.array(data[at:at + n], dtype=np.int64)
        at += n
        ill, following = after_cards(prior, hit, wrong, cards, positives)
        for a, b in zip(ill, following):
            print("%.9f %.9f" % (a, b))


main()
