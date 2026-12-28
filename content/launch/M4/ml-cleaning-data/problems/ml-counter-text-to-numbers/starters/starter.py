import sys
import re

import numpy as np


def clean_amounts(texts):
    # TODO: your code here
    return np.zeros(len(texts))


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n = int(rows[at])
        texts = [row[1:-1] for row in rows[at + 1:at + 1 + n]]
        at += 1 + n
        values = clean_amounts(texts)
        print(" ".join("missing" if np.isnan(v) else "%.4f" % v for v in values))


main()
