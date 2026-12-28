import sys
import numpy as np


def after_cards(prior, hit, wrong, cards, positives):
    negatives = cards - positives
    log_odds = np.log(prior) - np.log1p(-prior)
    log_odds = log_odds + positives * (np.log(hit) - np.log(wrong))
    log_odds = log_odds + negatives * (np.log1p(-hit) - np.log1p(-wrong))
    a = prior * hit ** positives * (1.0 - hit) ** negatives
    b = (1.0 - prior) * wrong ** positives * (1.0 - wrong) ** negatives
    ill = a / (a + b)
    return ill, ill * hit + (1.0 - ill) * wrong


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
