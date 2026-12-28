import sys
import numpy as np
import re


def sentence_lengths(text, short_forms):
    return []


def main():
    lines = sys.stdin.read().split("\n")
    for case in range(int(lines[0])):
        short_forms = lines[1 + 2 * case].split()[1:]
        text = lines[2 + 2 * case].replace("\\u0964", "\u0964")
        lengths = [int(x) for x in sentence_lengths(text, short_forms)]
        print(" ".join(map(str, [len(lengths)] + lengths)))


main()
