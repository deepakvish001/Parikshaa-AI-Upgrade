import sys
import unicodedata

import numpy as np


def fit_on_board(name, w):
    pass


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(int(rows[0])):
        w = int(rows[1 + 2 * i])
        name = "".join(chr(int(x, 16)) for x in rows[2 + 2 * i].split())
        many, text = fit_on_board(name, w)
        print(many)
        print(" ".join("%04X" % ord(c) for c in text))


main()
