import sys


def solve(data):
    # TODO: data is every number of the input as a list of byte strings.
    # Order the points by distance to the hub, then x, then y. Return the lines to print.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
