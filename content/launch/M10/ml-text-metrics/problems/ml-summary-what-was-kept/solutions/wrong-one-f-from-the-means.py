import sys
from collections import Counter

import numpy as np


def runs(text, n):
    return Counter(zip(*(text[i:] for i in range(n))))


def in_order(x, y):
    code = {}
    x = [code.setdefault(w, len(code)) for w in x]
    y = np.array([code.setdefault(w, len(code)) for w in y], dtype=np.int64)
    row = np.zeros(len(y) + 1, dtype=np.int64)
    for w in x:
        row[1:] = np.maximum.accumulate(np.maximum(row[1:], row[:-1] + (y == w)))
    return int(row[-1])


def three(c, a, b, beta):
    if c == 0:
        return [0.0, 0.0, 0.0]
    r, p = c / a, c / b
    return [r, p, (1 + beta ** 2) * p * r / (beta ** 2 * p + r)]


def summary_scores(refs, summaries, n, beta):
    rows = []
    for ref, summ in zip(refs, summaries):
        a, b = runs(ref, n), runs(summ, n)
        c = sum((a & b).values())
        by_runs = three(c, sum(a.values()), sum(b.values()), beta)
        by_order = three(in_order(ref, summ), len(ref), len(summ), beta)
        rows.append(by_runs + by_order)
    m = np.mean(np.array(rows), axis=0)
    for i in (0, 3):
        if m[i] > 0:
            m[i + 2] = (1 + beta ** 2) * m[i] * m[i + 1] / (beta ** 2 * m[i + 1] + m[i])
    return m


def main():
    data = sys.stdin.read().split()
    at = 1

    def text():
        nonlocal at
        m = int(data[at])
        at += 1 + m
        return data[at - m:at]

    for _ in range(int(data[0])):
        s, n, beta = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        refs, summaries = [], []
        for _ in range(s):
            refs.append(text())
            summaries.append(text())
        print(" ".join("%.6f" % x for x in summary_scores(refs, summaries, n, beta)))


main()
