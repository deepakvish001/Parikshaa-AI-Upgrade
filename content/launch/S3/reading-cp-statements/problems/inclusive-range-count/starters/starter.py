import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: q k a b, then q pairs
    # l r. Return the lines to print: the 2 counts for each range.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
