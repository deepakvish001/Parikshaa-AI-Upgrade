import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, then n order ids.
    # Return the lines to print: after each order, the first id seen exactly once so far, or NONE.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
