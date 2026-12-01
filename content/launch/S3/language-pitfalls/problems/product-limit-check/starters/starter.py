import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, L, then n pairs a b.
    # Return the lines to print: YES or NO for each pair, then the number of YES.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
