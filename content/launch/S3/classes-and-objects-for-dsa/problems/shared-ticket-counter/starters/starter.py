import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # A class Counter with a class-level total is a good start.
    # Return the lines to print, one for each get and total.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
