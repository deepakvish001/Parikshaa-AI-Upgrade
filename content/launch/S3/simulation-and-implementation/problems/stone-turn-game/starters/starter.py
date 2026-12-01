import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, then the n pile sizes.
    # Return the 2 lines to print: the number of turns, then 1 letter A or B per pile.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
