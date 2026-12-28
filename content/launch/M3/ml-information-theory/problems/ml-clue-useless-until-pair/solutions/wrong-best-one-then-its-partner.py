import sys
import numpy as np


def best_clue_pair(clues, card):
    n, m = clues.shape
    base = int(clues.max()) + 1
    cards = int(card.max()) + 1

    def bits(codes):
        c = np.bincount(codes)
        c = c[c > 0]
        return np.log2(n) - (c * np.log2(c)).sum() / n

    def info(codes):
        return bits(codes) + free - bits(codes * cards + card)

    free = bits(card)
    alone = [info(clues[:, j]) for j in range(m)]
    pairs, scores = [], []
    for a in range(m):
        for b in range(a + 1, m):
            pairs.append((a, b))
            scores.append(info(clues[:, a] * base + clues[:, b]))
    scores = np.array(scores)
    star = int(np.argmax(np.array(alone) >= max(alone) - 1e-9))
    mine = np.array([s if star in p else -1.0 for p, s in zip(pairs, scores)])
    first = int(np.argmax(mine >= mine.max() - 1e-9))
    a, b = pairs[first]
    return a, b, alone[a], alone[b], scores[first] - alone[a], scores[first]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        rows = np.array(data[at:at + n * (m + 1)], dtype=np.int64).reshape(n, m + 1)
        at += n * (m + 1)
        a, b, *bits = best_clue_pair(rows[:, :m].copy(), rows[:, m].copy())
        print("%d %d" % (a, b), " ".join("%.9f" % x for x in bits))


main()
