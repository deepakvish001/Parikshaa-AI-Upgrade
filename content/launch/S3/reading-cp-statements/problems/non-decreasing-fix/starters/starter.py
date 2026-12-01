import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each row
    # n and n heights. Return the lines to print: the 2 totals for each row.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
