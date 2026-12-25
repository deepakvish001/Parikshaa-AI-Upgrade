import sys

import pandas as pd


def still_out(issued, returned):
    # TODO: your code here
    return []


def main():
    lines = sys.stdin.read().split("\n")
    pos = 1
    for _ in range(int(lines[0])):
        n, m = map(int, lines[pos].split())
        rows = [x[1:-1] for x in lines[pos + 1:pos + 1 + n + m]]
        pos += 1 + n + m
        out = still_out(rows[:n], rows[n:])
        print(" ".join(f"{code}:{pieces}" for code, pieces in out) if out else "NONE")


main()
