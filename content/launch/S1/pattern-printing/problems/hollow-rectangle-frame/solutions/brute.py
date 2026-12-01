# Fills the whole r x c box with stars first, then clears every inside cell
# (rows 2..r-1 and columns 2..c-1) to a space, and only then prints the box row by row.
import sys

data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
box = [["*"] * c for _ in range(r)]
for i in range(1, r - 1):
    for j in range(1, c - 1):
        box[i][j] = " "
for row in box:
    print("".join(row))
