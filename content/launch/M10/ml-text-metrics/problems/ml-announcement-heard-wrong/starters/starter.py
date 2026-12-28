import sys
import numpy as np


def error_rates(refs, heard):
    pass


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n = int(rows[at])
        said = ["" if r == "-" else r for r in rows[at + 1:at + 1 + 2 * n]]
        at += 1 + 2 * n
        wer, cer = error_rates(said[0::2], said[1::2])
        print("%.6f %.6f" % (wer, cer))


main()
