import sys

sys.setrecursionlimit(10000)


def place_queens(r, n, col_of, col_used, d1, d2, first):
    # Rows 0 .. r - 1 already have a queen: col_of[i] is its column, and col_used, d1 (index r + c) and
    # d2 (index r - c + n - 1) mark the columns and diagonals they attack.
    # Try every safe column c in row r, from left to right. When every row has a queen, copy col_of into
    # first if first is still empty.
    # Return how many boards this call finds.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
