import sys
from fractions import Fraction


def after_cards(prior, hit, wrong, cards, positives):
    ill_out, next_out = [], []
    for k, m in zip(cards, positives):
        ill, healthy = prior, 1 - prior
        for c in range(k):
            if c < m:
                ill *= hit
                healthy *= wrong
            else:
                ill *= 1 - hit
                healthy *= 1 - wrong
        chance = ill / (ill + healthy)
        ill_out.append(chance)
        next_out.append(chance * hit + (1 - chance) * wrong)
    return ill_out, next_out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        prior, hit, wrong = (Fraction(x) for x in data[at + 1:at + 4])
        at += 4
        cards = [int(x) for x in data[at:at + n]]
        at += n
        positives = [int(x) for x in data[at:at + n]]
        at += n
        for a, b in zip(*after_cards(prior, hit, wrong, cards, positives)):
            print("%.9f %.9f" % (float(a), float(b)))


main()
