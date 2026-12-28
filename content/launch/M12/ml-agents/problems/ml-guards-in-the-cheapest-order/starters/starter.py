import sys
import numpy as np


def cheapest_round(teams):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        g = int(data[at])
        at += 1
        teams = []
        for _ in range(g):
            k, tight = int(data[at]), data[at + 1] == "1"
            at += 2
            rows = np.array(data[at:at + 3 * k], dtype=np.float64).reshape(3, k)
            at += 3 * k
            teams.append((tight, rows[0], rows[1], rows[2]))
        print("%.6f %.6f" % cheapest_round(teams))


main()
