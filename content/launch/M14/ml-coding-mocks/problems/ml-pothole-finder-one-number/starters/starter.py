import sys
import numpy as np


def finder_score(real, guess, line):
    return 0.0, 0, 0, 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, g, line = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        real = np.array(data[at:at + 6 * m], dtype=np.float64).reshape(m, 6)
        at += 6 * m
        guess = np.array(data[at:at + 6 * g], dtype=np.float64).reshape(g, 6)
        at += 6 * g
        score, right, wrong, skipped = finder_score(real, guess, line)
        print("%.6f %d %d %d" % (score, right, wrong, skipped))


main()
