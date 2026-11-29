# Fills the whole n by n square, cell by cell, and only at the end cuts the spaces off the right of each row.
import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    row = ""
    for j in range(1, n + 1):
        if i == j or i + j == n + 1:
            row += "*"
        else:
            row += " "
    print(row.rstrip())
