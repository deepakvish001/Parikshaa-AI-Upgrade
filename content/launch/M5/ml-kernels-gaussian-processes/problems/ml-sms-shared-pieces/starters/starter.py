import sys
import numpy as np


def message_likeness(texts, k):
    pass


def main():
    lines = [x.rstrip("\r") for x in sys.stdin.read().split("\n")]
    at = 1
    for _ in range(int(lines[0])):
        n, k = map(int, lines[at].split())
        table = np.asarray(message_likeness(lines[at + 1:at + 1 + n], k))
        for row in table.tolist():
            print(" ".join("%.6f" % x for x in row))
        at += 1 + n


main()
