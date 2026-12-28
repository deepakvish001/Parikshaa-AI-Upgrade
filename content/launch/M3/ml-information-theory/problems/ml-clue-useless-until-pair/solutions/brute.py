import sys
import math
from collections import Counter


def info(xs, ys):
    n = len(xs)
    both, left, right = Counter(zip(xs, ys)), Counter(xs), Counter(ys)
    return sum(c / n * math.log2(c * n / (left[x] * right[y])) for (x, y), c in both.items())


def best_clue_pair(clues, card):
    m = len(clues[0])
    column = [[row[j] for row in clues] for j in range(m)]
    scores = {}
    for a in range(m):
        for b in range(a + 1, m):
            scores[a, b] = info(list(zip(column[a], column[b])), card)
    top = max(scores.values())
    a, b = min(pair for pair, s in scores.items() if s >= top - 1e-9)
    extra = 0.0
    for v in set(column[a]):
        rounds = [i for i in range(len(card)) if column[a][i] == v]
        extra += len(rounds) / len(card) * info([column[b][i] for i in rounds], [card[i] for i in rounds])
    return a, b, info(column[a], card), info(column[b], card), extra, scores[a, b]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        rows = [[int(x) for x in data[at + i * (m + 1):at + (i + 1) * (m + 1)]] for i in range(n)]
        at += n * (m + 1)
        got = best_clue_pair([row[:m] for row in rows], [row[m] for row in rows])
        print("%d %d %.9f %.9f %.9f %.9f" % got)


main()
