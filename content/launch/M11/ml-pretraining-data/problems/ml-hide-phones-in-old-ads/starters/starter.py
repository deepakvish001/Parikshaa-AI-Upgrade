import sys
import re
import numpy as np

RUN = re.compile(r"[A-Za-z0-9._@-]+")
DIGITS = re.compile(r"(\+?)([0-9]+)")


def mask_line(text):
    pass


def main():
    data = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        e = p = 0
        for row in data[at + 1:at + 1 + k]:
            masked, a, b = mask_line(row)
            print(masked)
            e += a
            p += b
        print(e, p)
        at += 1 + k


main()
