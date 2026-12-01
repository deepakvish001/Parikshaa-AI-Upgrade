import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each line of flags n and the string.
    # Return the lines to print: the fewest repaints, 1 line per test.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
