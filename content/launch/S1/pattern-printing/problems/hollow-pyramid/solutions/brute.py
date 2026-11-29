# Treats the picture as a grid with columns 1..2n-1 and asks each column: is it the left edge,
# the right edge, or in the bottom row? It stops at the right edge, so no row has trailing spaces.
import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    left = n - i + 1
    right = n + i - 1
    row = ""
    for j in range(1, right + 1):
        if j == left or j == right or (i == n and j >= left):
            row += "*"
        else:
            row += " "
    print(row)
