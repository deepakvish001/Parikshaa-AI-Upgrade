import sys
import numpy as np


def ladder(n, duels, start, step, seat):
    rating = [float(start)] * n
    points = (0.5, 1.0, 0.0)
    for a, b, result in duels.tolist():
        old_a, old_b = rating[a], rating[b]
        expected = 1 / (1 + 10 ** ((old_b - old_a - seat) / 400))
        change = step * (points[result] - expected)
        rating[a] = old_a + change
        rating[b] = old_b + step * (1 - points[result] - 1 / (1 + 10 ** ((rating[a] + seat - old_b) / 400)))
    return np.array(rating)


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
