import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, m, the n card values,
    # then the m budgets. Return the lines to print, 1 per customer: a card value or -1.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
