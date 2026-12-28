import sys
import numpy as np


def find_wanted(ticked, others):
    return np.zeros(len(others), dtype=np.int64)


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        _, _, m, n, _ = map(int, rows[at].split())
        notes = [row.split() for row in rows[at + 1:at + 1 + m + n]]
        at += 1 + m + n
        print(*[int(x) for x in find_wanted(notes[:m], notes[m:])])


main()
