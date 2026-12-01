import sys

sys.setrecursionlimit(10000)

MOVES = [(-2, -1), (-2, 1), (-1, -2), (-1, 2), (1, -2), (1, 2), (2, -1), (2, 1)]


def count_tours(r, c, left):
    # The knight stands on (r, c); left free squares are still unvisited.
    # Return how many ways it can visit all of them, each exactly once.
    # Mark on the way down, unmark on the way back, and stop early at a dead square.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
