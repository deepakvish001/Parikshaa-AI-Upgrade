import sys
import numpy as np
import re
from collections import Counter


def one_spelling(words, keep):
    return list(words), 0, 0


def main():
    lines = sys.stdin.read().split("\n")
    for case in range(int(lines[0])):
        words = lines[2 + 3 * case].split()
        keep = lines[3 + 3 * case].split()[1:]
        new, changed, spellings = one_spelling(words, keep)
        print("%d %d" % (changed, spellings))
        print(" ".join(new))


main()
