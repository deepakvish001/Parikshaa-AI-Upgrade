import sys
import numpy as np


def ladder(n, duels, start, step, seat):
    # This program runs, but its ratings are not right.
    rating = np.full(n, float(start))
    for a, b, result in duels.tolist():
        expected = 1 / (1 + 10 ** ((rating[b] - rating[a] - seat) / 400))
        took = 1.0 if result == 1 else 0.0
        rating[a] += step * (took - expected)
        expected = 1 / (1 + 10 ** ((rating[a] + seat - rating[b]) / 400))
        took = 1.0 if result == 2 else 0.0
        rating[b] += step * (took - expected)
    return rating


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, start, step, seat = (int(x) for x in data[at:at + 5])
        at += 5
        duels = data[at:at + 3 * m].reshape(m, 3)
        at += 3 * m
        print(" ".join("%.6f" % x for x in ladder(n, duels, start, step, seat)))


main()
