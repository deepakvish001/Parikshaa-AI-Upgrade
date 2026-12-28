import sys
from collections import Counter

import numpy as np


def spelling_scores(truth, tries, top, beta):
    pass


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        k, top, beta = rows[at].split()
        k, top, beta = int(k), int(top), float(beta)
        truth = rows[at + 1]
        tries = ["" if r == "-" else r for r in rows[at + 2:at + 2 + k]]
        at += 2 + k
        print(" ".join("%.6f" % x for x in spelling_scores(truth, tries, top, beta)))


main()
