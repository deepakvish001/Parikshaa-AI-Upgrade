import sys
from fractions import Fraction


def one_patient(prior, hit, wrong, bad, stuck, k, m):
    # story: [chance so far, chance that a card is positive in it, ill, faulty]
    stories = [
        [prior * (1 - bad), hit, True, False],
        [prior * bad, stuck, True, True],
        [(1 - prior) * (1 - bad), wrong, False, False],
        [(1 - prior) * bad, stuck, False, True],
    ]
    careless = [prior, 1 - prior]
    rates = [bad * stuck + (1 - bad) * hit, bad * stuck + (1 - bad) * wrong]
    for c in range(k):
        positive = c < m
        for s in stories:
            s[0] *= s[1] if positive else 1 - s[1]
        for i in range(2):
            careless[i] *= rates[i] if positive else 1 - rates[i]
    every = sum(s[0] for s in stories)
    ill = sum(s[0] for s in stories if s[2]) / every
    faulty = sum(s[0] for s in stories if s[3]) / every
    return ill, faulty, careless[0] / (careless[0] + careless[1])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        five = [Fraction(x) for x in data[at + 1:at + 6]]
        at += 6
        cards = [int(x) for x in data[at:at + n]]
        at += n
        positives = [int(x) for x in data[at:at + n]]
        at += n
        for k, m in zip(cards, positives):
            print("%.9f %.9f %.9f" % tuple(float(x) for x in one_patient(*five, k, m)))


main()
