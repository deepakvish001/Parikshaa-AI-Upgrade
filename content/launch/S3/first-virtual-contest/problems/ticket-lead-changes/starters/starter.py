import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each day n and the string.
    # Return the lines to print: the number of lead changes, 1 line per day.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
