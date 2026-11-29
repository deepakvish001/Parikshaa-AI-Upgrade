import sys


def solve(data):
    # TODO: data is every number of the input as a list of strings.
    # Return the lines to print: every route as "u v w", by cost, then u, then v.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(map(str, lines)) + "\n")


main()
