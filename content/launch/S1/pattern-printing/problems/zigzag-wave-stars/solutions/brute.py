# Draws the whole 3 x n picture first (3 lists of n characters), walking the wave column by column,
# then prints each row with its spaces at the end cut off.
import sys

n = int(sys.stdin.read().split()[0])
grid = [[" "] * n for _ in range(3)]
for j in range(1, n + 1):
    if j % 4 == 2:
        grid[0][j - 1] = "*"
    elif j % 4 == 0:
        grid[2][j - 1] = "*"
    else:
        grid[1][j - 1] = "*"
for r in range(3):
    print("".join(grid[r]).rstrip())
