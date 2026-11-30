import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, q, then n daily
    # amounts, then q targets. Return the lines to print: 1 per target, a day number or NEVER.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
