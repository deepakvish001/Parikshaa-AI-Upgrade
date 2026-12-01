import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, k, then the n values.
    # Return the lines to print: 1 line: the largest window sum and its first start.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
