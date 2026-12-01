import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then n and k for each test.
    # Return the lines to print: YES or NO, 1 line per test.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
