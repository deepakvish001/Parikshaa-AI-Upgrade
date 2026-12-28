import sys
from collections import Counter

import numpy as np


def subtitle_score(candidates, references, top):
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
