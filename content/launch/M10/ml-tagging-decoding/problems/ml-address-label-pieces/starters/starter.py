import sys
import numpy as np


def read_label(pieces, tags):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        pieces = data[at + 1:at + 1 + n]
        tags = data[at + 1 + n:at + 1 + 2 * n]
        at += 1 + 2 * n
        spans = read_label(pieces, tags)
        print(len(spans))
        for kind, first, last, text in spans:
            print(kind, first, last, text)


main()
