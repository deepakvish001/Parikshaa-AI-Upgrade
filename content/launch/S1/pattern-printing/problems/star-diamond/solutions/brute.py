# One square of 2n - 1 by 2n - 1 cells: a cell is a star when its steps to the centre, across plus down, are at most n - 1.
import sys

n = int(sys.stdin.read().split()[0])
for r in range(1, 2 * n):
    row = ""
    for c in range(1, 2 * n):
        if abs(r - n) + abs(c - n) <= n - 1:
            row += "*"
        else:
            row += " "
    print(row.rstrip())
