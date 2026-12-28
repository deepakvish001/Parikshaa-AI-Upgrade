import sys
import numpy as np


def learn_joins(words, weights, k):
    now = [w.tolist() for w in words]
    weight = weights.tolist()
    counts, holders = {}, {}

    def add(i):
        for pair in set(zip(now[i], now[i][1:])):
            counts[pair] = counts.get(pair, 0) + weight[i]
            holders.setdefault(pair, set()).add(i)

    def remove(i):
        for pair in set(zip(now[i], now[i][1:])):
            counts[pair] -= weight[i]
            holders[pair].discard(i)
            if counts[pair] == 0:
                del counts[pair]

    def joined(word, pair, new):
        out, j = [], 0
        while j < len(word):
            if j + 1 < len(word) and word[j] == pair[0] and word[j + 1] == pair[1]:
                out.append(new)
                j += 2
            else:
                out.append(word[j])
                j += 1
        return out

    for i in range(len(now)):
        add(i)
    rows = []
    while len(rows) < k and counts:
        best = min(counts, key=lambda pair: (-counts[pair], pair))
        rows.append((best[0], best[1], counts[best]))
        for i in list(holders[best]):
            remove(i)
            now[i] = joined(now[i], best, 255 + len(rows))
            add(i)
    total = sum(c * len(w) for c, w in zip(weight, now))
    return np.array(rows, dtype=np.int64).reshape(-1, 3), total


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        w, k = int(data[at]), int(data[at + 1])
        at += 2
        words, weights = [], []
        for _ in range(w):
            size = int(data[at + 1])
            weights.append(int(data[at]))
            words.append(data[at + 2:at + 2 + size].copy())
            at += 2 + size
        rows, total = learn_joins(words, np.array(weights, dtype=np.int64), k)
        print(len(rows), int(total))
        for a, b, c in rows:
            print(int(a), int(b), int(c))


main()
