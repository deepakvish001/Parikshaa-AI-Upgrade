import sys
import numpy as np


def mirror_and_plain(game, u, v):
    pairs = np.concatenate((game(u), game(1.0 - u)))
    single = game(v)
    return (pairs.mean(), pairs.std(ddof=1) / np.sqrt(len(pairs)),
            single.mean(), single.std(ddof=1) / np.sqrt(len(single)))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, d, e = [int(x) for x in data[at:at + 3]]
        g, h = float(data[at + 3]), float(data[at + 4])
        at += 5
        a = np.array(data[at:at + d], dtype=np.float64)
        at += d
        table = np.array(data[at:at + 3 * m * d], dtype=np.float64).reshape(3 * m, d)
        at += 3 * m * d

        def game(x):
            return x ** e @ a + g * x.max(axis=1) + h * np.abs(2 * x - 1).sum(axis=1)

        print("%.9f %.9f %.9f %.9f" % tuple(mirror_and_plain(game, table[:m], table[m:])))


main()
