import sys

sys.setrecursionlimit(10000)

n = 0
full = 0
free = []  # bit c of free[r] is set when cell (r, c) is '.'


def count_placements(row, cols, diag1, diag2):
    # Rows 0 .. row - 1 already hold a queen each. Bit c of cols / diag1 / diag2 is set when
    # column c of this row is attacked. Return how many ways rows row .. n - 1 can be finished.
    # Blocked cells do not stop attacks.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
