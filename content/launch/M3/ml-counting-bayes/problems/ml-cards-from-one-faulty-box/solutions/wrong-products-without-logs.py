import sys
import numpy as np


def one_box(prior, hit, wrong, bad, stuck, cards, positives):
    negatives = cards - positives

    def part(count, rate):
        if rate <= 0.0:
            return np.where(count == 0, 0.0, -np.inf)
        return count * np.log(rate)

    def seen(rate):
        return part(positives, rate) + part(negatives, 1.0 - rate)

    log_ill, log_healthy = np.log(prior), np.log1p(-prior)
    log_good = np.log1p(-bad)
    log_bad = np.log(bad) if bad > 0 else -np.inf
    good_ill = log_ill + log_good + seen(hit)
    good_healthy = log_healthy + log_good + seen(wrong)
    faulty = log_bad + seen(stuck)
    ill = np.logaddexp(good_ill, log_ill + faulty)
    healthy = np.logaddexp(good_healthy, log_healthy + faulty)
    every = np.logaddexp(ill, healthy)

    c_ill = log_ill + seen(bad * stuck + (1.0 - bad) * hit)
    c_healthy = log_healthy + seen(bad * stuck + (1.0 - bad) * wrong)
    careless = np.exp(c_ill - np.logaddexp(c_ill, c_healthy))
    def raw(rate):
        return rate ** positives * (1.0 - rate) ** negatives

    a = prior * ((1.0 - bad) * raw(hit) + bad * raw(stuck))
    b = (1.0 - prior) * ((1.0 - bad) * raw(wrong) + bad * raw(stuck))
    return a / (a + b), bad * raw(stuck) / (a + b), careless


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
