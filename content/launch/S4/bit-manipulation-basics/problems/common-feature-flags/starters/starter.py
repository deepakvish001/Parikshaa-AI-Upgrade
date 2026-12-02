import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then n feature masks.
    # Return the line to print: the AND of all masks, the OR of all masks, and how many features
    # exactly 1 user has.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(str(solve(data)) + "\n")


main()
