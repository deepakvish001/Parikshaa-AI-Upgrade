import sys
import numpy as np


def hidden_strength(wins, a):
    k = len(wins)
    met = wins + wins.T
    s = np.zeros(k)

    def score(s):
        gap = s[:, None] - s[None, :]
        house = np.logaddexp(0, -s) + np.logaddexp(0, s)
        return -np.sum(wins * np.logaddexp(0, -gap)) - a * house.sum()

    def slopes(s):
        p = 1 / (1 + np.exp(s[None, :] - s[:, None]))
        h = 1 / (1 + np.exp(-s))
        first = wins.sum(axis=1) - (met * p).sum(axis=1) + a * (1 - 2 * h)
        bend = met * p * (1 - p)
        second = np.diag(bend.sum(axis=1) + 2 * a * h * (1 - h)) - bend
        return first, second

    now = score(s)
    for _ in range(200):
        first, second = slopes(s)
        step = np.linalg.solve(second, first)
        rate = 1.0
        while rate > 1e-9 and score(s + rate * step) < now - 1e-10 * abs(now):
            rate /= 2
        s = s + rate * step
        now = score(s)
        if np.abs(step).max() < 1e-10:
            break
    s = np.log((wins.sum(axis=1) + a) / (wins.sum(axis=0) + a))
    second = slopes(s)[1]
    return s, np.sqrt(np.diag(np.linalg.inv(second)))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, a = int(data[at]), float(data[at + 1])
        at += 2
        wins = np.array(data[at:at + k * k], dtype=np.float64).reshape(k, k)
        at += k * k
        s, doubt = hidden_strength(wins, a)
        print(" ".join("%.6f" % x for x in s))
        print(" ".join("%.6f" % x for x in doubt))


main()
