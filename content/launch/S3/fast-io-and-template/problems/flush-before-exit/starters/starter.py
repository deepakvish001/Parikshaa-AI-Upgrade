import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: q, then the queries
    # ("1 x" or "2"). Return the lines to print: 1 per query.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
