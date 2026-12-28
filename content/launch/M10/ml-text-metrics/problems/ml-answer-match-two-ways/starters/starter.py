import sys
import re
from collections import Counter

import numpy as np


def match_scores(answer, accepted):
    pass


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        k = int(rows[at])
        exact, f1 = match_scores(rows[at + 1], rows[at + 2:at + 2 + k])
        at += 2 + k
        print("%d %.6f" % (exact, f1))


main()
