import sys
import numpy as np


def honest_test(tickets, season, first, ahead, stride):
    n = len(tickets)
    e = np.arange(first, n - ahead + 1, stride)
    steps = np.abs(tickets[season:] - tickets[:-season])
    scale = np.cumsum(steps)[e - season - 1] / (e - season)
    e, scale = e[scale > 0], scale[scale > 0]
    if len(e) == 0:
        return -1, np.zeros(4)
    j = np.arange(ahead)
    true = tickets[e[:, None] + j]
    last = tickets[e - 1][:, None]
    slope = (last - tickets[0]) / (e - 1)[:, None]
    guesses = [
        last,
        tickets[(e - season)[:, None] + j % season],
        (np.cumsum(tickets)[e - 1] / e)[:, None],
        last + (j + 1) * slope,
    ]
    scores = np.zeros(4)
    for k, guess in enumerate(guesses):
        error = np.abs(true - guess).mean(axis=1)
        scores[k] = error.mean() / scale.mean()
    best = int(np.argmax(scores <= scores.min() + 1e-9))
    return best, scores


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, season, first, ahead, stride = [int(v) for v in data[at:at + 5]]
        at += 5
        tickets = np.array(data[at:at + n], dtype=np.int64)
        at += n
        best, scores = honest_test(tickets, season, first, ahead, stride)
        print(int(best), " ".join("%.7f" % v for v in scores))


main()
