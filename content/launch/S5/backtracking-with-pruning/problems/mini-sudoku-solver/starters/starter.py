import sys

sys.setrecursionlimit(10000)

grid = []      # grid[r][c] is 0 for an empty cell, else the digit 1..6
row_used = []  # bit d of row_used[r] is set when digit d is already in row r
col_used = []
box_used = []


def box_of(r, c):
    # Boxes are 2 rows by 3 columns.
    # TODO: your code here
    return 0


def fill_grid(left):
    # left empty cells remain. Fill them all so that every row, column and box has 1..6 once.
    # Return True when the grid is complete (it is then left filled in).
    # TODO: your code here
    return False


def main():
    # read the input, solve, print
    pass


main()
