import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: t, then for each class n, k and the n scores.
    # Return the lines to print: the number of qualifying pairs, 1 line per class.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
