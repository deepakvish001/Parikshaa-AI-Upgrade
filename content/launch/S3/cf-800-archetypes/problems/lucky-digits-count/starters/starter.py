import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then n, a and b for each test.
    # Return the lines to print: the count of good house numbers, 1 line per test.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
