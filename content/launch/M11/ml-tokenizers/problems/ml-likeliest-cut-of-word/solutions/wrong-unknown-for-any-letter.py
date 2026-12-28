import sys
import numpy as np


def best_cut(name, pieces, scores, miss):
    worth = dict(zip(pieces, scores.tolist()))
    place = {p: k for k, p in enumerate(pieces)}
    longest = max(map(len, pieces))
    n = len(name)
    total, used, step = [0] * (n + 1), [0] * (n + 1), [0] * n
    for i in range(n - 1, -1, -1):
        best = None
        for size in range(min(longest, n - i), 0, -1):
            s = worth.get(name[i:i + size])
            if size == 1:
                s = miss if s is None else max(s, miss)
            if s is None:
                continue
            key = (s + total[i + size], -1 - used[i + size])
            if best is None or key > best:
                best = key
                step[i] = size
        total[i], used[i] = best[0], -best[1]
    ids, i = [], 0
    while i < n:
        ids.append(place.get(name[i:i + step[i]], -1))
        i += step[i]
    return total[0], ids


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        v, miss = int(data[at]), int(data[at + 1])
        pieces = data[at + 2:at + 2 + v]
        scores = np.array(data[at + 2 + v:at + 2 + 2 * v], dtype=np.int64)
        name = data[at + 2 + 2 * v]
        at += 3 + 2 * v
        score, ids = best_cut(name, pieces, scores, miss)
        print(*([int(score), len(ids)] + list(ids)))


main()
