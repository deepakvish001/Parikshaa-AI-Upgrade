# Draws the sign on a grid of 6 rows and 8 columns, one cell at a time, then prints each row.
import sys

h = int(sys.stdin.read().split()[0])
grid = [[" "] * 8 for _ in range(6)]
for r in range(4):
    grid[r][3 - r] = "/"
    grid[r][4 + r] = chr(92)        # chr(92) is the backslash character
for c in range(1, 7):
    grid[3][c] = "_"
    grid[5][c] = "_"
for r in (4, 5):
    grid[r][0] = "|"
    grid[r][7] = "|"
digits = str(h)
for i in range(3):
    grid[4][2 + i] = digits[i]
for r in range(6):
    print("".join(grid[r]).rstrip())
