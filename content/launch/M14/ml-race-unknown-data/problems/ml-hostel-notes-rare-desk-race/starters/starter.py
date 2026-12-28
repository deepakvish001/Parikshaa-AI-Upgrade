import sys
import numpy as np


def route_notes(notes, desk, k, fresh):
    # TODO: your code here
    return np.zeros(len(fresh), dtype=int)


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, k, m = (int(v) for v in rows[at].split()[2:])
        old = [row.split() for row in rows[at + 1:at + 1 + n]]
        fresh = [row.split() for row in rows[at + 1 + n:at + 1 + n + m]]
        at += 1 + n + m
        desk = np.array([int(row[0]) for row in old])
        print(" ".join(str(int(v)) for v in route_notes([row[1:] for row in old], desk, k, fresh)))


main()
