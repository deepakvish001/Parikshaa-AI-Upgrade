import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, T, then the n prices (as text).
    # Return the lines to print: 1 line with the number of pairs.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
