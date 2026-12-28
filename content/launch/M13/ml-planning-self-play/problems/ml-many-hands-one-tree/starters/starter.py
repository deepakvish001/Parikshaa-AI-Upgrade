import sys
import numpy as np


def read_ahead(first, kids, prior, value, rounds, hands, lost, c):
    return np.zeros(kids[0], dtype=np.int64), np.zeros(kids[0]), 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rounds, hands, lost = [int(x) for x in data[at:at + 4]]
        c = float(data[at + 4])
        at += 5
        kids = np.array(data[at:at + n], dtype=np.int64)
        prior = np.array(data[at + n:at + 2 * n], dtype=np.float64)
        value = np.array(data[at + 2 * n:at + 3 * n], dtype=np.float64)
        at += 3 * n
        first = 1 + np.cumsum(kids) - kids
        visits, means, vain = read_ahead(first, kids, prior, value, rounds, hands, lost, c)
        print(" ".join(str(int(x)) for x in visits))
        print(" ".join("%.6f" % x for x in means))
        print(int(vain))


main()
