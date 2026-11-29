import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings.
    # Keep every copy of every bid; for each extremes line return "min max" or EMPTY.
    # Return the lines to print.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
