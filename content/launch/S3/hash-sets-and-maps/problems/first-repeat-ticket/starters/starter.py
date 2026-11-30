import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # Walk the tickets in order and remember the ones already scanned (a set).
    # Return the lines to print: the first ticket scanned a second time, or NONE.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
