import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, then n prices.
    # Return the lines to print: the profit, the buy day and the sell day, on 1 line.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
