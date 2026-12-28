import sys
import numpy as np


def fill_boxes(chats, B):
    pass


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, B = map(int, rows[at].split())
        at += 1
        chats = [rows[at + i].split()[1:] for i in range(n)]
        at += n
        table, clashes = fill_boxes(chats, B)
        for row in table.tolist():
            print(" ".join(map(str, row)))
        print(int(clashes))


main()
