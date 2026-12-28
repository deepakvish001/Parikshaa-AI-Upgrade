import sys
import numpy as np


def pair_order(search, grades, scores):
    rows = {}
    for s, g, x in zip(search.tolist(), grades.tolist(), scores.tolist()):
        rows.setdefault(s, []).append((g, x))
    right = tied = pairs = 0
    for group in rows.values():
        for i, (g, x) in enumerate(group):
            for h, y in group[i + 1:]:
                if g == h:
                    continue
                pairs += 1
                if x == y:
                    tied += 1
                elif (g > h) == (x > y):
                    right += 1
    if pairs == 0:
        return 0, 0, 0, -1.0
    return right, tied, pairs, (right + tied / 2) / pairs


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        search, grades, scores = data[at:at + 3 * n].reshape(3, n).copy()
        at += 3 * n
        print("%d %d %d %.6f" % pair_order(search, grades, scores))


main()
