import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: q, then q amounts.
    # Return the lines to print: 1 line per amount: the pieces, then the 10 counts.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
