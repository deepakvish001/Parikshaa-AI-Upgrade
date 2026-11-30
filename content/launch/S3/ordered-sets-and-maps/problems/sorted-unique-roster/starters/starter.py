import sys


def solve(data):
    # TODO: data is every token of the input as a list of strings.
    # Keep the names present in a set; for every show, return the names in sorted order joined
    # by spaces, or EMPTY. Return the lines to print.
    return []


def main():
    data = sys.stdin.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
