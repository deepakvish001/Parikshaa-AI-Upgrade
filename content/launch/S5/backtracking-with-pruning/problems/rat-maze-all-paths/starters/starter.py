import sys

sys.setrecursionlimit(10000)

# The four moves in dictionary order of their letters: D < L < R < U.
MOVES = [(1, 0, 'D'), (0, -1, 'L'), (0, 1, 'R'), (-1, 0, 'U')]


def find_paths(r, c, path, out):
    # Golu stands on (r, c); path holds the letters of the moves so far and every cell on the
    # way is marked visited. Add every way to reach the corner (n - 1, n - 1) to out.
    # TODO: your code here
    pass


def main():
    # read the input, solve, print
    pass


main()
