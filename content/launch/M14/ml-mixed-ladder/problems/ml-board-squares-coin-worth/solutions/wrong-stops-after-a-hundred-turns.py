import sys
import numpy as np


def square_worth(to, coins, bold, small, big, keep):
    n = len(to)
    chance = np.zeros((n, n))
    gain = np.zeros(n)
    here = np.arange(n - 1)
    for sides, share in ((small, 1.0 - bold[:-1]), (big, bold[:-1])):
        for k in range(1, sides + 1):
            p = share / sides
            fits = here + k < n
            s = here[fits]
            q = to[s + k]
            np.add.at(chance, (s, q), p[fits])
            gain[s] += p[fits] * coins[q]
            stuck = here[~fits]
            chance[stuck, stuck] += p[~fits]
    worth = np.zeros(n)
    for _ in range(100):
        worth = gain + keep * chance @ worth
    return worth


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, small, big, keep = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        to = np.array(data[at:at + n], dtype=np.int64)
        coins = np.array(data[at + n:at + 2 * n], dtype=np.int64)
        bold = np.array(data[at + 2 * n:at + 3 * n], dtype=np.float64)
        at += 3 * n
        print(" ".join("%.6f" % (v + 0.0) for v in square_worth(to, coins, bold, small, big, keep)))


main()
