import sys
from collections import Counter

import numpy as np


def grams(text, n):
    return Counter(zip(*(text[i:] for i in range(n))))


def subtitle_score(candidates, references, top):
    good, total = np.zeros(top), np.zeros(top)
    c = r = 0
    for cand, refs in zip(candidates, references):
        m = len(cand)
        c += m
        r += min((len(ref) for ref in refs), key=lambda size: (abs(size - m), size))
        for n in range(1, top + 1):
            most = Counter()
            for ref in refs:
                most |= grams(ref, n)
            good[n - 1] += sum(x for g, x in grams(cand, n).items() if g in most)
            total[n - 1] += max(0, m - n + 1)
    p = good / np.maximum(total, 1)
    b = 0.0 if c == 0 else float(np.exp(min(0.0, 1 - r / c)))
    score = b * float(np.exp(np.mean(np.log(p)))) if p.min() > 0 else 0.0
    return p, b, score


def main():
    data = sys.stdin.read().split()
    at = 1

    def text():
        nonlocal at
        m = int(data[at])
        at += 1 + m
        return data[at - m:at]

    for _ in range(int(data[0])):
        s, top = int(data[at]), int(data[at + 1])
        at += 2
        candidates, references = [], []
        for _ in range(s):
            q = int(data[at])
            at += 1
            candidates.append(text())
            references.append([text() for _ in range(q)])
        p, b, score = subtitle_score(candidates, references, top)
        print(" ".join("%.6f" % x for x in list(p) + [b, score]))


main()
