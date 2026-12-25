import sys

import pandas as pd


def shelf_order(labels):
    # TODO: your code here
    return []


def main():
    lines = sys.stdin.read().split("\n")
    pos = 1
    for _ in range(int(lines[0])):
        labels = lines[pos].split()[1:]
        pos += 1
        answer = shelf_order(labels)
        print(" ".join(answer) if answer else "EMPTY")


main()
