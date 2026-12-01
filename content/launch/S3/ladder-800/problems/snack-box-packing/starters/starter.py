import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then x, y and c for
    # each order. Return the lines to print: the fewest cartons for each order.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
