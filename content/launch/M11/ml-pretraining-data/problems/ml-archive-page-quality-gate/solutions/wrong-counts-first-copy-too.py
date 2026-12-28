import sys
import numpy as np


def page_verdict(lines):
    words = [w for ln in lines for w in ln.split()]
    w = len(words)
    if w < 10:
        return "short"
    c = sum(len(x) for x in words)
    if c < 3 * w or c > 10 * w:
        return "word-length"
    s = sum(1 for x in words for ch in x if not (ch.isascii() and ch.isalnum()))
    if 5 * s > c:
        return "symbols"
    e = sum(1 for ln in lines if ln.endswith("..."))
    if 10 * e > 3 * len(lines):
        return "ellipsis"
    r = sum(1 for ln in lines if lines.count(ln) > 1)
    if 4 * r > len(lines):
        return "repeats"
    return "keep"


def main():
    data = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(data[0])):
        m = int(data[at])
        print(page_verdict(data[at + 1:at + 1 + m]))
        at += 1 + m


main()
