import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each shop n, d and the n heights.
    # Return the lines to print: the fewest shelves, 1 line per shop.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
