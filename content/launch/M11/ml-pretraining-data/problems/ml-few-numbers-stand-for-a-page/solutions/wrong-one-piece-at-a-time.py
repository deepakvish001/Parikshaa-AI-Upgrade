import sys
import numpy as np

P = 2147483647


def find_twins(pages, a, b, bands, rows):
    H = bands * rows
    a, b = a.tolist(), b.tolist()
    sets = [set(page.tolist()) for page in pages]
    sigs = []
    for pieces in sets:
        sigs.append([min((a[h] * x + b[h]) % P for x in pieces) for h in range(H)])
    pairs, guess, true = [], [], []
    for i in range(len(pages)):
        for j in range(i + 1, len(pages)):
            if any(sigs[i][k:k + rows] == sigs[j][k:k + rows] for k in range(0, H, rows)):
                pairs.append((i, j))
                guess.append(sum(x == y for x, y in zip(sigs[i], sigs[j])) / H)
                true.append(len(sets[i] & sets[j]) / len(sets[i] | sets[j]))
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
            print("%d %d %.9f %.9f" % (i, j, g, s))


main()
