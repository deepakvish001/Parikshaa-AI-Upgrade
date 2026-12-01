import sys


def solve(data):
    # TODO: data is every token of the input as a list of byte strings: q, then q pairs
    # (operation, price). Return the lines to print, 1 for every sell, count and smallest-above.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    lines = solve(data)
    sys.stdout.write("\n".join(lines) + "\n")


main()
