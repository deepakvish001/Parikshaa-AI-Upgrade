import sys
from collections import Counter

import numpy as np


def summary_scores(refs, summaries, n, beta):
    pass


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
