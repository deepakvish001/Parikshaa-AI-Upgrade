import sys
import numpy as np
from collections import Counter


def reviews_to_rows(train, new, min_count, max_words, width):
    pass


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    out = []
    for _ in range(int(lines[0])):
        a, b, min_count, max_words, width = map(int, lines[at].split())
        at += 1
        train = [lines[at + i].split()[1:] for i in range(a)]
        at += a
        new = [lines[at + i].split()[1:] for i in range(b)]
        at += b
        words, ids, mask, share = reviews_to_rows(train, new, min_count, max_words, width)
        out.append("%d %.6f" % (len(words) + 2, share))
        for row in ids.tolist():
            out.append(" ".join(map(str, row)))
        for row in mask.tolist():
            out.append(" ".join(map(str, row)))
    print("\n".join(out))


main()
