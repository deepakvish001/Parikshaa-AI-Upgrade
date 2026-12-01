import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, p, then the n cards.
    # Return the lines to print: for each player, the number of cards and then the cards.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
