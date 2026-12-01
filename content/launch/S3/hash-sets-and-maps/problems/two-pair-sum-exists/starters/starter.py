import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: n, then the n entries.
    # Return "YES\ni j k l" for 2 pairs with no common index and equal sums, or "NO".
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    sys.stdout.write(f"{solve(data)}\n")


main()
