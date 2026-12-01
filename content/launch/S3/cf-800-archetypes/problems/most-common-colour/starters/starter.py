import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each test n and n colours.
    # Return the lines to print: the fewest repaints and the number of colours that reach it, 1 line per test.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
