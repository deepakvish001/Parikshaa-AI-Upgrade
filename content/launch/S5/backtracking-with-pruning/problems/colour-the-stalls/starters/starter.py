import sys

sys.setrecursionlimit(10000)


def paint_from(pos, colours, pattern, cur, lines):
    # cur holds the colours of stalls 0 .. pos - 1, already checked.
    # Try every allowed colour on stall pos, in the given order, and skip a colour that clashes.
    # When every stall is painted, add "".join(cur) to lines.
    # Return how many colourings this call lists.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
