import sys
import unicodedata

import numpy as np


def fit_on_board(name, w):
    starts = []
    before = ""
    for i, ch in enumerate(name):
        mark = unicodedata.category(ch) in ("Mn", "Mc") or ch == "\u200c"
        consonant = "\u0915" <= ch <= "\u0939" or "\u0958" <= ch <= "\u095f"
        joined = consonant and before == "\u094d"
        if i == 0 or not (mark or joined):
            starts.append(i)
        before = ch
    if len(starts) <= w:
        return len(starts), name
    return len(starts), name[:starts[w - 1]] + "."


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(int(rows[0])):
        w = int(rows[1 + 2 * i])
        name = "".join(chr(int(x, 16)) for x in rows[2 + 2 * i].split())
        many, text = fit_on_board(name, w)
        print(many)
        print(" ".join("%04X" % ord(c) for c in text))


main()
