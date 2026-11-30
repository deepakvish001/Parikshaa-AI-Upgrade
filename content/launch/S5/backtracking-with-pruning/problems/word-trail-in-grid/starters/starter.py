import sys

sys.setrecursionlimit(10000)

STEPS = [(-1, 0), (1, 0), (0, -1), (0, 1)]  # up, down, left, right: side neighbours only


def trace_from(grid, word, k, i, j):
    # Can word[k:] be traced starting at cell (i, j)? Cells on the trail so far hold '#'.
    # Mark (i, j) with '#' before you go to a neighbour, and put its letter back afterwards.
    # TODO: your code here
    return False


def has_trail(grid, word, have):
    # have[ch] is how many times letter ch is in the grid. Try every start cell with trace_from.
    # TODO: your code here
    return False


def main():
    # read the input, solve, print
    pass


main()
