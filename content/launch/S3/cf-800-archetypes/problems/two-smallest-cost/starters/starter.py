import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each test n, n prices and n stalls.
    # Return the lines to print: the cheapest total of 2 items from different stalls, or -1, 1 line per test.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
