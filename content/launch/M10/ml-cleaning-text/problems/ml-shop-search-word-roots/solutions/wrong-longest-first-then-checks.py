import sys
import numpy as np
from collections import Counter


def root_quality(words, groups, table, rules, m):
    change = dict(rules)
    longest = max((len(s) for s in change), default=0)

    def root(word):
        while word not in table:
            for size in range(min(longest, len(word)), 0, -1):
                if word[-size:] in change:
                    if len(word) - size < m:
                        return word
                    word = word[:-size] + change[word[-size:]]
                    break
            else:
                return word
        return table[word]

    def pairs(labels):
        c = np.array(list(Counter(labels).values()), dtype=np.int64)
        return int((c * (c - 1) // 2).sum())

    roots = [root(w) for w in words]
    groups = groups.tolist()
    n = len(words)
    same = pairs(groups)
    apart = n * (n - 1) // 2 - same
    right = pairs(zip(groups, roots))
    over = pairs(roots) - right
    under = same - right
    return roots, over, over / apart if apart else 0.0, under, under / same if same else 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, r, q, m = map(int, data[at:at + 4])
        at += 4
        words = data[at:at + 2 * n:2]
        groups = np.array(data[at + 1:at + 2 * n:2], dtype=np.int64)
        at += 2 * n
        table = dict(zip(data[at:at + 2 * r:2], data[at + 1:at + 2 * r:2]))
        at += 2 * r
        rules = [(data[at + 2 * i], data[at + 2 * i + 1].replace("-", "")) for i in range(q)]
        at += 2 * q
        roots, over, over_share, under, under_share = root_quality(words, groups, table, rules, m)
        print(" ".join(roots))
        print("%d %.6f %d %.6f" % (over, over_share, under, under_share))


main()
