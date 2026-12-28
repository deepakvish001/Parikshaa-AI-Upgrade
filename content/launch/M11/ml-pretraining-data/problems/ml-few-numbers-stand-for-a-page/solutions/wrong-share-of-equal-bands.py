import sys
import numpy as np

P = 2147483647


def find_twins(pages, a, b, bands, rows):
    joined = np.concatenate(pages)
    starts = np.cumsum([0] + [len(p) for p in pages[:-1]])
    sig = np.empty((len(pages), bands * rows), dtype=np.int64)
    for h in range(bands * rows):
        values = (a[h] * joined + b[h]) % P
        sig[:, h] = np.minimum.reduceat(values, starts)
    found = set()
    for k in range(bands):
        shelf = {}
        for i, key in enumerate(map(tuple, sig[:, k * rows:(k + 1) * rows].tolist())):
            for j in shelf.setdefault(key, []):
                if j != i:
                    found.add((j, i))
            shelf[key].append(i)
    pairs = np.array(sorted(found), dtype=np.int64).reshape(-1, 2)
    same = sig[pairs[:, 0]] == sig[pairs[:, 1]]
    guess = same.reshape(len(pairs), bands, rows).all(axis=2).mean(axis=1)
    sets = [np.unique(p) for p in pages]
    true = np.empty(len(pairs))
    for r, (i, j) in enumerate(pairs):
        both = len(np.intersect1d(sets[i], sets[j], assume_unique=True))
        true[r] = both / (len(sets[i]) + len(sets[j]) - both)
    return pairs, guess, true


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
            print("%d %d %.6f %.6f" % (i, j, g, s))


main()
