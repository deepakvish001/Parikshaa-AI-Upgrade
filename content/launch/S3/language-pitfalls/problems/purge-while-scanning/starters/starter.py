import sys


def solve(data):
    # TODO: data is every token of the input as byte strings: n, t, then the n scores.
    # Return the 2 lines to print: the number of photos left, then the photos (or NONE).
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
