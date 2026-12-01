# Checks every one of the 2n columns of every row on its own: column c is a star when it is in the left wing
# (c <= i) or in the right wing (c > 2n - i). Slower to think about, but it never counts spaces.
import sys

n = int(sys.stdin.read().split()[0])
for r in range(1, 2 * n + 1):
    i = r if r <= n else 2 * n + 1 - r
    row = ""
    for c in range(1, 2 * n + 1):
        if c <= i or c > 2 * n - i:
            row += "*"
        else:
            row += " "
    print(row)
