import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: t, then for each case
    # n and the n votes. Return the lines to print: 1 per case, "winner votes".
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
