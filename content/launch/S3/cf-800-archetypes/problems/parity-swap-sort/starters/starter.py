import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each row
    # n and the n weights. Return the lines to print: YES or NO for each row.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
