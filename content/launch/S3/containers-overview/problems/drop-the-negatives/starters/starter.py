import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # Build a new list of the numbers that are not negative, in order, and count the rest.
    # Return the lines to print: the kept numbers (or NONE), then the count removed.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
