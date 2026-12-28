import sys
import numpy as np


def span_report(true_tags, found_tags, types):
    pass


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        s, k = map(int, rows[at].split())
        types = rows[at + 1].split()
        at += 2
        true_tags = [rows[at + 2 * i].split() for i in range(s)]
        found_tags = [rows[at + 2 * i + 1].split() for i in range(s)]
        at += 2 * s
        print(" ".join("%.6f" % v for v in span_report(true_tags, found_tags, types)))


main()
