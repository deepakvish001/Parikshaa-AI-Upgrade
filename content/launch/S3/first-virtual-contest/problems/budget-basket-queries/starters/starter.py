import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, q, the n prices, then the q budgets.
    # Return the lines to print: the largest number of toys, 1 line per budget.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
