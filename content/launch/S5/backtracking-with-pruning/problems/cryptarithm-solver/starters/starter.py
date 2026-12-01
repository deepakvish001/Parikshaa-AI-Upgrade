import sys

sys.setrecursionlimit(10000)


def solve_column(col, k, col_sum, carry, cols, result, val, used, lead, letters, best, count):
    # Work on column col (0 = the rightmost). cols[col] lists its addend letters; k is the next one.
    # col_sum is the sum of the digits so far in this column, carry comes from column col - 1.
    # At the end (col == len(result)) count a solution when carry is 0, and keep the smallest digits.
    # TODO: your code here
    return


def solve_puzzle(puzzle):
    # Return (number of solutions, smallest digit string for the letters in alphabetical order or None).
    # TODO: your code here
    return 0, None


def main():
    # read the input, solve, print
    pass


main()
