import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then x and k for each test.
    # Return the lines to print: per test, the fewest coins of 2 and k that make exactly x, or -1.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
