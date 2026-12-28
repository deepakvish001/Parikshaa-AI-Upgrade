import sys
import numpy as np

P = 2147483647


def find_twins(pages, a, b, bands, rows):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, bands, rows = (int(x) for x in data[at:at + 3])
        at += 3
        H = bands * rows
        a, b = data[at:at + H], data[at + H:at + 2 * H]
        at += 2 * H
        pages = []
        for _ in range(n):
            size = int(data[at])
            pages.append(data[at + 1:at + 1 + size])
            at += 1 + size
        pairs, guess, true = find_twins(pages, a, b, bands, rows)
        print(len(pairs))
        for (i, j), g, s in zip(pairs, guess, true):
            print("%d %d %.9f %.9f" % (i, j, g, s))


main()
