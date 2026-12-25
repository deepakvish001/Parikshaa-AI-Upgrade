import sys

import pandas as pd


def take_report(names):
    # TODO: your code here
    return None, 0


def main():
    lines = sys.stdin.read().split("\n")
    pos = 1
    for _ in range(int(lines[0])):
        names = lines[pos].split()[1:]
        pos += 1
        best, missing = take_report(names)
        print("NaN" if best is None else best, missing)


main()
